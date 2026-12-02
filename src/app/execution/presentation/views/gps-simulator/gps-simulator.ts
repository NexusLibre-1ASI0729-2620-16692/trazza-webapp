import {ChangeDetectionStrategy, Component, computed, DestroyRef, inject, OnInit, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatButton} from '@angular/material/button';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatIcon} from '@angular/material/icon';
import {TranslatePipe} from '@ngx-translate/core';
import {ExecutionStore} from '../../../application/execution.store';
import {Trip} from '../../../domain/model/trip.entity';
import {TrackingSource} from '../../../domain/model/tracking-source.value-object';
import {RoutePoint, simulateRoute} from '../../../domain/services/simulated-route';
import {FeedbackService} from '../../../../shared/presentation/services/feedback.service';
import {LocaleService} from '../../../../shared/presentation/services/locale.service';
import {MapPoint, MapStop, RouteMap} from '../../../../shared/presentation/components/route-map/route-map';
import {EmptyState} from '../../../../shared/presentation/components/empty-state/empty-state';

interface SimulatorLogEntry {
  id: number;
  time: string;
  text: string;
  alert: boolean;
}

/**
 * Demo tool for carriers: sends GPS points along a picked-up trip as the phone or the simulated IoT device, so the
 * tracking, the street map and the deviation alerts can be shown without driving the route.
 */
@Component({
  selector: 'app-gps-simulator',
  imports: [FormsModule, MatButton, MatCheckbox, MatFormFieldModule, MatInput, MatSelectModule, MatIcon, TranslatePipe,
    RouteMap, EmptyState],
  templateUrl: './gps-simulator.html',
  styles: `
    .simulator-log {
      max-height: 14rem; overflow: auto; margin: 0; padding: 0.5rem; list-style: none; border-radius: 6px;
      background: var(--trazza-surface-muted, #f4f6fb); font: 12px ui-monospace, monospace;
    }
    .simulator-log .alert { color: #b42318; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GpsSimulator implements OnInit {
  static readonly MIN_INTERVAL_SECONDS = 1;
  static readonly MAX_INTERVAL_SECONDS = 60;

  protected readonly store = inject(ExecutionStore);
  protected readonly locale = inject(LocaleService);
  private readonly feedback = inject(FeedbackService);

  protected readonly sources = [TrackingSource.PHONE, TrackingSource.IOT];
  protected readonly loading = signal(true);
  protected readonly tripId = signal<string | null>(null);
  protected readonly source = signal<TrackingSource>(TrackingSource.PHONE);
  protected readonly intervalSeconds = signal(3);
  protected readonly stepsPerLeg = signal(20);
  protected readonly deviate = signal(false);
  protected readonly running = signal(false);
  protected readonly sent = signal<MapPoint[]>([]);
  protected readonly alerts = signal<MapPoint[]>([]);
  protected readonly log = signal<SimulatorLogEntry[]>([]);

  protected readonly trips = computed(() => this.store.trips().filter(trip => trip.canTrack));
  protected readonly trip = computed(() => this.trips().find(trip => trip.id === this.tripId()) ?? null);
  protected readonly stops = computed<MapStop[]>(() => {
    const trip = this.trip();
    if (!trip) return [];
    return [
      { label: this.locale.instant('fields.origin'), ...trip.origin, color: '#64748b' },
      { label: this.locale.instant('fields.pickup'), ...trip.pickup, color: '#0037b0' },
      { label: this.locale.instant('fields.delivery'), ...trip.delivery, color: '#16a34a' },
      { label: this.locale.instant('fields.destination'), ...trip.destination, color: '#64748b' }
    ];
  });

  private timer: ReturnType<typeof setInterval> | null = null;
  private path: RoutePoint[] = [];
  private index = 0;
  private logId = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearTimer());
  }

  ngOnInit(): void {
    this.store.loadTrips()
      .then(() => this.tripId.set(this.trips()[0]?.id ?? null))
      .catch(error => this.feedback.showError(error))
      .finally(() => this.loading.set(false));
  }

  protected selectTrip(id: string): void {
    this.tripId.set(id);
    this.sent.set([]);
    this.alerts.set([]);
  }

  protected start(): void {
    const trip = this.trip();
    if (!trip) return;
    try {
      const seconds = Math.min(Math.max(Math.round(this.intervalSeconds()), GpsSimulator.MIN_INTERVAL_SECONDS),
        GpsSimulator.MAX_INTERVAL_SECONDS);
      this.path = simulateRoute(GpsSimulator.stopsOf(trip), this.stepsPerLeg(), this.deviate());
      this.index = 0;
      this.sent.set([]);
      this.alerts.set([]);
      this.running.set(true);
      this.addLog('simulator.started', { count: this.path.length });
      this.timer = setInterval(() => void this.sendNext(trip.id), seconds * 1000);
    } catch (error) {
      this.feedback.showError(error);
    }
  }

  protected stop(key = 'simulator.stopped'): void {
    this.clearTimer();
    this.running.set(false);
    this.addLog(key);
  }

  private async sendNext(tripId: string): Promise<void> {
    if (this.index >= this.path.length) {
      this.stop('simulator.arrived');
      return;
    }
    const [latitude, longitude] = this.path[this.index++];
    try {
      const result = await this.store.recordTrackingPoint(tripId,
        { latitude, longitude, speedKmh: 35 + Math.round(Math.random() * 20) }, this.source());
      this.sent.update(points => [...points, { latitude, longitude }]);
      this.addLog('simulator.point-sent', { index: this.index, total: this.path.length, status: result.tripStatus });
      if (result.alert) {
        this.alerts.update(points => [...points, { latitude: result.alert!.latitude, longitude: result.alert!.longitude }]);
        this.addLog('simulator.alert', { km: result.alert.deviationKm }, true);
      }
    } catch (error) {
      this.stop('simulator.failed');
      this.feedback.showError(error);
    }
  }

  private addLog(key: string, params: Record<string, string | number> = {}, alert = false): void {
    const entry = { id: ++this.logId, time: new Date().toLocaleTimeString(this.locale.language()), text: this.locale.instant(key, params), alert };
    this.log.update(entries => [entry, ...entries].slice(0, 200));
  }

  private clearTimer(): void {
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null;
  }

  private static stopsOf(trip: Trip): RoutePoint[] {
    return [trip.origin, trip.pickup, trip.delivery, trip.destination]
      .filter(place => place.latitude !== null && place.longitude !== null)
      .map(place => [place.latitude!, place.longitude!]);
  }
}
