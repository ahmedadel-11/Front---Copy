import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatMenuModule } from '@angular/material/menu';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { SearchService, SearchFilter, SearchCriteria } from '../../services/search.service';
import { Subject, takeUntil, startWith, map } from 'rxjs';

export interface SearchFieldConfig {
  key: string;
  label: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'select';
  operators?: string[];
  selectOptions?: { value: any; label: string }[];
  searchable?: boolean; // Whether this field should be included in general search
}

@Component({
  selector: 'app-advanced-search',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatChipsModule,
    MatAutocompleteModule,
    MatMenuModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatExpansionModule,
    MatDividerModule
  ],
  templateUrl: './advanced-search.component.html',
  styleUrl: './advanced-search.component.scss'
})
export class AdvancedSearchComponent implements OnInit, OnDestroy {
  @Input() placeholder: string = 'Search...';
  @Input() searchFields: SearchFieldConfig[] = [];
  @Input() suggestions: string[] = [];
  @Input() showAdvancedFilters: boolean = true;
  @Input() showSortOptions: boolean = true;
  
  @Output() searchChange = new EventEmitter<SearchCriteria>();
  @Output() suggestionRequested = new EventEmitter<string>();

  searchControl = new FormControl('');
  filteredSuggestions: string[] = [];
  
  currentFilters: SearchFilter[] = [];
  currentSort = { field: '', direction: 'asc' as 'asc' | 'desc' };
  
  // New filter form
  newFilter = {
    field: '',
    operator: 'contains',
    value: '',
    value2: ''
  };
  
  advancedFiltersExpanded = false;
  
  private destroy$ = new Subject<void>();

  // Operator options for different data types
  operatorOptions = {
    string: [
      { value: 'contains', label: 'Contains' },
      { value: 'equals', label: 'Equals' },
      { value: 'startsWith', label: 'Starts with' },
      { value: 'endsWith', label: 'Ends with' }
    ],
    number: [
      { value: 'equals', label: 'Equals' },
      { value: 'greaterThan', label: 'Greater than' },
      { value: 'lessThan', label: 'Less than' },
      { value: 'greaterThanOrEqual', label: 'Greater than or equal' },
      { value: 'lessThanOrEqual', label: 'Less than or equal' },
      { value: 'between', label: 'Between' }
    ],
    date: [
      { value: 'equals', label: 'On date' },
      { value: 'greaterThan', label: 'After' },
      { value: 'lessThan', label: 'Before' },
      { value: 'between', label: 'Between dates' }
    ],
    boolean: [
      { value: 'equals', label: 'Equals' }
    ],
    select: [
      { value: 'equals', label: 'Equals' }
    ]
  } as const;

  constructor(private searchService: SearchService) {}

  ngOnInit() {
    // Setup search term autocomplete
    this.searchControl.valueChanges.pipe(
      startWith(''),
      takeUntil(this.destroy$)
    ).subscribe(value => {
      if (typeof value === 'string') {
        this.filterSuggestions(value);
        this.suggestionRequested.emit(value);
        this.emitSearchCriteria();
      }
    });

    // Setup suggestions filtering
    this.filterSuggestions('');
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private filterSuggestions(value: string) {
    if (!value) {
      this.filteredSuggestions = this.suggestions.slice(0, 10);
      return;
    }
    
    const filterValue = value.toLowerCase();
    this.filteredSuggestions = this.suggestions
      .filter(suggestion => suggestion.toLowerCase().includes(filterValue))
      .slice(0, 10);
  }

  addFilter() {
    if (!this.newFilter.field || !this.newFilter.value) return;

    const fieldConfig = this.searchFields.find(f => f.key === this.newFilter.field);
    if (!fieldConfig) return;

    const filter: SearchFilter = {
      field: this.newFilter.field,
      operator: this.newFilter.operator as any,
      value: this.newFilter.value,
      dataType: fieldConfig.type as any
    };

    if (this.newFilter.operator === 'between' && this.newFilter.value2) {
      filter.value2 = this.newFilter.value2;
    }

    // Replace existing filter for the same field or add new one
    const existingIndex = this.currentFilters.findIndex(f => f.field === filter.field);
    if (existingIndex >= 0) {
      this.currentFilters[existingIndex] = filter;
    } else {
      this.currentFilters.push(filter);
    }

    // Reset form
    this.newFilter = {
      field: '',
      operator: 'contains',
      value: '',
      value2: ''
    };

    this.emitSearchCriteria();
  }

  removeFilter(index: number) {
    this.currentFilters.splice(index, 1);
    this.emitSearchCriteria();
  }

  clearAllFilters() {
    this.currentFilters = [];
    this.searchControl.setValue('');
    this.currentSort = { field: '', direction: 'asc' };
    this.emitSearchCriteria();
  }

  onSortChange(field: string, direction: 'asc' | 'desc') {
    this.currentSort = { field, direction };
    this.emitSearchCriteria();
  }

  getOperatorsForField(fieldKey: string): Array<{value: string, label: string}> {
    const field = this.searchFields.find(f => f.key === fieldKey);
    if (!field) return [];
    
    if (field.operators) {
      return field.operators.map(op => 
        this.operatorOptions[field.type as keyof typeof this.operatorOptions]?.find((opt: any) => opt.value === op)
      ).filter(Boolean) as Array<{value: string, label: string}>;
    }
    
    const operators = this.operatorOptions[field.type as keyof typeof this.operatorOptions] || [];
    return [...operators] as Array<{value: string, label: string}>;
  }

  getFieldLabel(fieldKey: string): string {
    const field = this.searchFields.find(f => f.key === fieldKey);
    return field ? field.label : fieldKey;
  }

  getOperatorLabel(operator: string, fieldKey: string): string {
    const field = this.searchFields.find(f => f.key === fieldKey);
    if (!field) return operator;
    
    const operatorOption = this.operatorOptions[field.type as keyof typeof this.operatorOptions]?.find((op: any) => op.value === operator);
    return operatorOption ? operatorOption.label : operator;
  }

  shouldShowSecondValue(operator: string): boolean {
    return operator === 'between';
  }

  getInputType(fieldKey: string): string {
    const field = this.searchFields.find(f => f.key === fieldKey);
    if (!field) return 'text';
    
    switch (field.type) {
      case 'number': return 'number';
      case 'date': return 'date';
      case 'boolean': return 'checkbox';
      default: return 'text';
    }
  }

  private emitSearchCriteria() {
    const criteria: SearchCriteria = {
      searchTerm: this.searchControl.value || '',
      filters: this.currentFilters,
      sortField: this.currentSort.field,
      sortDirection: this.currentSort.direction,
      page: 1,
      pageSize: 10
    };

    this.searchChange.emit(criteria);
  }

  // Method to update suggestions from parent component
  updateSuggestions(suggestions: string[]) {
    this.suggestions = suggestions;
    this.filterSuggestions(this.searchControl.value || '');
  }
}