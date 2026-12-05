import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
})
export class SearchBarComponent {
  @Input() placeholder = 'Search burgers, pizza, ramen...';
  @Input() query = '';
  @Output() queryChange = new EventEmitter<string>();

  onInputChange(value: string): void {
    this.query = value;
    this.queryChange.emit(value);
  }

  clearSearch(): void {
    this.query = '';
    this.queryChange.emit('');
  }
}
