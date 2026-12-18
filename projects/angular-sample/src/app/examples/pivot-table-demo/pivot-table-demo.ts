import { Component } from '@angular/core';
import { PTDMain } from '@pivottabledev/angular';
import type { IPTDStateInputParams } from '@pivottabledev/js';

@Component({
  selector: 'pivot-table-demo',
  imports: [PTDMain],
  templateUrl: './pivot-table-demo.html',
  styleUrls: ['./pivot-table-demo.css'],
})
export class PivotTableDemo {
  public state: IPTDStateInputParams = {
    id: 'ptd-state',
    dataset: {
      dataSource: {
        type: 'pivottabledev',
        // Step 4.a. Specify the URL of your PivotTableDev server
        url: 'wss://demo.pivottable.dev',
        // Uncomment the line below to connect to your local PivotTableDev server
        // url: "ws://localhost:9501",
        // Step 4.b. Specify the name of your data source
        name: 'StateNames',
      },
    },
    slice: {
      rows: [
        {
          fieldName: 'Year',
        },
        {
          fieldName: 'Gender',
        },
        {
          fieldName: 'Name',
        },
      ],
      values: [
        {
          fieldName: 'Count',
          aggregation: 'sum',
        },
      ],
      columns: [
        {
          fieldName: 'State',
        },
      ],
    },
  };
}
