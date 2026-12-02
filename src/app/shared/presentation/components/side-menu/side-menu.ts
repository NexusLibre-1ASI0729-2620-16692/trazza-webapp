import {ChangeDetectionStrategy, Component, computed, inject, output} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {MatIcon} from '@angular/material/icon';
import {TranslatePipe} from '@ngx-translate/core';
import {IamStore} from '../../../../iam/application/iam.store';

export interface MenuOption {
  link: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-side-menu',
  imports: [RouterLink, RouterLinkActive, MatIcon, TranslatePipe],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SideMenu {
  static readonly CARRIER_OPTIONS: readonly MenuOption[] = Object.freeze([
    { link: '/dashboard', label: 'option.dashboard', icon: 'home' },
    { link: '/matchmaking/return-routes', label: 'option.return-routes', icon: 'alt_route' },
    { link: '/matchmaking/open-shipments', label: 'option.open-shipments', icon: 'inventory_2' },
    { link: '/matchmaking/proposals', label: 'option.proposals', icon: 'forum' },
    { link: '/execution/trips', label: 'option.trips', icon: 'local_shipping' },
    { link: '/execution/gps-simulator', label: 'option.gps-simulator', icon: 'route' },
    { link: '/execution/iot-devices', label: 'option.iot-devices', icon: 'sensors' },
    { link: '/iam/vehicles', label: 'option.vehicles', icon: 'directions_car' },
    { link: '/iam/drivers', label: 'option.drivers', icon: 'badge' },
    { link: '/iam/saved-addresses', label: 'option.saved-addresses', icon: 'bookmark' },
    { link: '/reputation/ratings', label: 'option.ratings', icon: 'star' },
    { link: '/reputation/points', label: 'option.points', icon: 'redeem' },
    { link: '/billing/plans', label: 'option.plans', icon: 'credit_card' },
    { link: '/billing/subscriptions', label: 'option.subscriptions', icon: 'event_repeat' },
    { link: '/billing/settlements', label: 'option.settlements', icon: 'account_balance_wallet' },
    { link: '/iam/profile', label: 'option.profile', icon: 'person' }
  ]);

  static readonly MERCHANT_OPTIONS: readonly MenuOption[] = Object.freeze([
    { link: '/dashboard', label: 'option.dashboard', icon: 'home' },
    { link: '/matchmaking/shipment-requests', label: 'option.shipment-requests', icon: 'inventory_2' },
    { link: '/matchmaking/proposals', label: 'option.proposals', icon: 'forum' },
    { link: '/execution/trips', label: 'option.trips', icon: 'location_on' },
    { link: '/iam/saved-addresses', label: 'option.saved-addresses', icon: 'bookmark' },
    { link: '/reputation/ratings', label: 'option.ratings', icon: 'star' },
    { link: '/reputation/points', label: 'option.points', icon: 'redeem' },
    { link: '/billing/settlements', label: 'option.settlements', icon: 'account_balance_wallet' },
    { link: '/iam/profile', label: 'option.profile', icon: 'person' }
  ]);

  readonly navigate = output<void>();

  private readonly iamStore = inject(IamStore);
  private readonly router = inject(Router);

  protected readonly options = computed(() => this.iamStore.isCarrier() ? SideMenu.CARRIER_OPTIONS : SideMenu.MERCHANT_OPTIONS);

  protected readonly accountLabel = computed(() => this.iamStore.isCarrier() ? 'menu.carrier-account' : 'menu.merchant-account');

  protected signOut(): void {
    this.iamStore.signOut();
    this.navigate.emit();
    this.router.navigate(['/iam/sign-in']).then();
  }
}
