import { Calculator } from './../../components/calculator/calculator';
import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator-view',
  imports: [Calculator],
  templateUrl: './calculator-view.html',
})
export default class CalculatorView { }
