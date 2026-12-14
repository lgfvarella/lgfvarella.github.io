import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PROFILE, SOCIALS } from '../../data/profile';

@Component({
    selector: 'app-contact',
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ContactComponent {
  readonly email = PROFILE.email;
  readonly linkedin = SOCIALS.find((s) => s.label === 'LinkedIn')?.url ?? '';
  readonly whatsapp = SOCIALS.find((s) => s.label === 'WhatsApp')?.url ?? '';
}
