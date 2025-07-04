import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ProductionService } from '../../services/production.service';
import { Subject, takeUntil } from 'rxjs';
import { Chart, registerables, LinearScale, TimeScale } from 'chart.js';
import 'chartjs-adapter-date-fns';

Chart.register(...registerables, LinearScale, TimeScale);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy, AfterViewInit
{
  @ViewChild('temperatureChart') chartCanvas!: ElementRef<HTMLCanvasElement>;
  private myChart: Chart | undefined;

  kpis: any = {};
  private unsubscribe$ = new Subject<void>();

  constructor(private productionService: ProductionService) { }

  ngOnInit(): void
  {
    this.getRealtimeKpis();
  }

  ngAfterViewInit(): void
  {
    this.initializeChart();
    this.getHistoricalTemperatures();
  }

  private initializeChart(): void
  {
    if (this.chartCanvas && this.chartCanvas.nativeElement)
    {
      const ctx = this.chartCanvas.nativeElement.getContext('2d');
      if (ctx)
      {
        this.myChart = new Chart(ctx,
          {
          type: 'line',
          data:
          {
            datasets: [
            {
                label: 'Temperatura Forno (°C)',
                data: [],
                backgroundColor: 'rgba(148,159,177,0.2)',
                borderColor: 'rgba(148,159,177,1)',
                pointBackgroundColor: 'rgba(148,159,177,1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(148,159,177,0.8)',
                fill: 'origin',
              }
            ],
            labels: []
          },
          options:
          {
            responsive: true,
            maintainAspectRatio: false,
            scales:
            {
              x:
              {
                type: 'time',
                time:
                {
                  unit: 'minute',
                  tooltipFormat: 'HH:mm:ss dd/MM',
                  displayFormats:
                  {
                    minute: 'HH:mm'
                  }
                },
                title:
                {
                  display: true,
                  text: 'Ora'
                }
              },
              y:
              {
                title:
                {
                  display: true,
                  text: 'Temperatura (°C)'
                }
              }
            },
            plugins:
            {
              legend: { display: true },
              tooltip:
              {
                callbacks:
                {
                  title: (context) =>
                  {
                    if (context[0] && context[0].parsed && context[0].parsed.x)
                    {
                      const date = new Date(context[0].parsed.x);
                      return date.toLocaleTimeString() + ' ' + date.toLocaleDateString();
                    }
                    return '';
                  }
                }
              }
            }
          }
        });
      }
    }
  }

  getRealtimeKpis(): void
  {
    this.productionService.getKpis()
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe(data =>
      {
        this.kpis = data;
      });
  }

  getHistoricalTemperatures(): void
  {
    this.productionService.getTemperatureHistory()
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe(history =>
      {
        if (this.myChart)
        {
          const labels = history.map(item => new Date(item.timestamp));
          const dataValues = history.map(item => item.value);

          this.myChart.data.labels = labels;
          this.myChart.data.datasets[0].data = dataValues;
          this.myChart.update();
        }
      });
  }

  ngOnDestroy(): void
  {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
    if (this.myChart)
    {
      this.myChart.destroy();
    }
  }

  getStatusColor(status: string): string
  {
    return status === 'Anomalo' ? 'red' : 'green';
  }
}
