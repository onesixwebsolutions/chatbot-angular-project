import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  userMessage = '';
  messages: { role: string, text: string }[] = [];
  isLoading = false;

  @ViewChild('chatBody') chatBody!: ElementRef;

  constructor(private http: HttpClient) {}

  sendMessage() {
    if (!this.userMessage.trim() || this.isLoading) return;

    this.messages.push({ role: 'You', text: this.userMessage });
    const payload = { message: this.userMessage };
    this.userMessage = '';
    this.isLoading = true;

    setTimeout(() => this.scrollToBottom(), 50);

    this.http.post(
      'https://localhost:7096/api/chat',
      payload,
      { responseType: 'text' }
    ).subscribe({
      next: (response) => {
        this.messages.push({ role: 'AI', text: response });
        this.isLoading = false;
        setTimeout(() => this.scrollToBottom(), 50);
      },
      error: () => {
        this.messages.push({
          role: 'AI',
          text: '⚠️ Unable to get response. Please try again.'
        });
        this.isLoading = false;
      }
    });
  }

  scrollToBottom() {
    if (this.chatBody) {
      this.chatBody.nativeElement.scrollTop =
        this.chatBody.nativeElement.scrollHeight;
    }
  }
}
