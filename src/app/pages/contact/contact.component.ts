import { Component, OnInit, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, ScrollRevealDirective],
  templateUrl: './contact.component.html'
})
export class ContactComponent implements OnInit {
  private route = inject(ActivatedRoute);

  topics = ['Franchise', 'Brand partnership', 'General'];
  model = { name: '', phone: '', email: '', topic: 'Franchise', message: '' };
  submitted = false;
  sent = false;
  copied = false;
  messageEdited = false;

  private queryBrand?: string;
  private queryInterest?: string;

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const topicParam = params['topic'] as string | undefined;
      if (topicParam) {
        const matched = this.topics.find(
          (t) => t.toLowerCase() === topicParam.toLowerCase()
        );
        if (matched) {
          this.model.topic = matched;
        }
      }

      this.queryBrand = params['brand'] as string | undefined;
      this.queryInterest = params['interest'] as string | undefined;

      if (!this.messageEdited) {
        this.model.message = this.getDefaultMessage(this.model.topic);
      }
    });
  }

  selectTopic(topic: string): void {
    this.model.topic = topic;
    if (!this.messageEdited || !this.model.message.trim()) {
      this.model.message = this.getDefaultMessage(topic);
      this.messageEdited = false;
    }
  }

  onMessageInput(value: string): void {
    const trimmed = value.trim();
    if (!trimmed) {
      this.messageEdited = false;
      return;
    }
    this.messageEdited = trimmed !== this.getDefaultMessage(this.model.topic).trim();
  }

  applySuggestedMessage(): void {
    this.model.message = this.getDefaultMessage(this.model.topic);
    this.messageEdited = false;
  }

  isCustomMessage(): boolean {
    return (
      this.messageEdited &&
      this.model.message.trim() !== this.getDefaultMessage(this.model.topic).trim()
    );
  }

  submit(form: NgForm): void {
    this.submitted = true;
    this.copied = false;

    if (form.invalid) {
      return;
    }

    const body = this.buildEnquiryText();
    const mailtoUrl = `mailto:stepzone.india@gmail.com?subject=${encodeURIComponent(
      'StepZone enquiry – ' + this.model.topic
    )}&body=${encodeURIComponent(body)}`;

    this.sent = true;

    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  copyDetails(): void {
    if (!navigator.clipboard) {
      return;
    }
    navigator.clipboard.writeText(this.buildEnquiryText()).then(() => {
      this.copied = true;
    });
  }

  resetForm(form: NgForm): void {
    const currentTopic = this.model.topic;
    const defaultMsg = this.getDefaultMessage(currentTopic);
    form.resetForm({
      name: '',
      phone: '',
      email: '',
      topic: currentTopic,
      message: defaultMsg
    });
    this.model.topic = currentTopic;
    this.model.message = defaultMsg;
    this.messageEdited = false;
    this.submitted = false;
    this.sent = false;
    this.copied = false;
  }

  private getDefaultMessage(topic: string): string {
    switch (topic) {
      case 'Brand partnership':
        if (this.queryBrand) {
          return `Hello StepZone team, I would like to enquire about ${this.queryBrand} and brand partnership opportunities with StepZone.`;
        }
        return 'Hello StepZone team, I am interested in a brand partnership with StepZone. Please share partnership details and onboarding requirements.';
      case 'General':
        if (this.queryInterest) {
          return `Hello StepZone team, I would like to enquire about ${this.queryInterest} and store availability.`;
        }
        return 'Hello StepZone team, I have a general enquiry regarding StepZone stores and collections. Please get in touch with me.';
      case 'Franchise':
      default:
        return 'Hello StepZone team, I am interested in opening a StepZone franchise store. Please share details regarding store requirements, investment, and onboarding.';
    }
  }

  private buildEnquiryText(): string {
    const m = this.model;
    return `Name: ${m.name.trim()}\nPhone: ${m.phone.trim()}\nEmail: ${m.email.trim()}\nInterested in: ${m.topic}\n\n${m.message.trim()}`;
  }
}
