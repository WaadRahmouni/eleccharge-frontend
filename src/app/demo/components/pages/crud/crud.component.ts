import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { Station, StationStatus } from 'src/app/models/station.model';
import { StationService } from 'src/app/station/station.service';
import * as L from 'leaflet';

@Component({
  templateUrl: './crud.component.html',
  providers: [MessageService]
})
export class CrudComponent implements OnInit {

  stationDialog = false;
  deleteStationDialog = false;
  deleteStationsDialog = false;

  stations: Station[] = [];
  station: Station = {} as Station;

  selectedStations: Station[] = [];
  submitted = false;

  map: any;
  marker: any;

  statuses = [
    { label: 'Available', value: StationStatus.Available },
    { label: 'Busy', value: StationStatus.Busy },
    { label: 'Offline', value: StationStatus.Offline },
    { label: 'Maintenance', value: StationStatus.Maintenance }
  ];

  constructor(
    private stationService: StationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loadStations();
    delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
  iconUrl: 'assets/leaflet/marker-icon.png',
  shadowUrl: 'assets/leaflet/marker-shadow.png',
});
  }

  initMap() {
    setTimeout(() => {

      if (this.map) {
        this.map.remove();
      }

      const defaultLat = 34.7406; // Sfax
      const defaultLng = 10.7603;

      this.map = L.map('map').setView([defaultLat, defaultLng], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
      }).addTo(this.map);

      this.map.on('click', (e: any) => {

        const lat = e.latlng.lat;
        const lng = e.latlng.lng;

        this.station.latitude = lat;
        this.station.longitude = lng;

        if (this.marker) {
          this.marker.setLatLng([lat, lng]);
        } else {
          this.marker = L.marker([lat, lng]).addTo(this.map);
        }
      });

      if (this.station.latitude && this.station.longitude) {
        this.marker = L.marker([
          this.station.latitude,
          this.station.longitude
        ]).addTo(this.map);

        this.map.setView(
          [this.station.latitude, this.station.longitude],
          14
        );
      }

    }, 300);
  }

 loadStations() {
  this.stationService.getStations().subscribe(data => {
    this.stations = data.map(s => ({
      ...s,
      imageUrl: 'assets/agil.png'
    }));
  });
}

  openNew() {
    this.station = {} as Station;
    this.submitted = false;
    this.stationDialog = true;

    setTimeout(() => this.initMap(), 300);
  }

  editStation(station: Station) {
    this.station = { ...station };
    this.stationDialog = true;

    setTimeout(() => this.initMap(), 300);
  }

  hideDialog() {
    this.stationDialog = false;
    this.submitted = false;
  }

  saveStation() {
    this.submitted = true;

    if (!this.station.name?.trim()) return;

    if (this.station.id) {
      this.stationService.updateStation(this.station.id, this.station)
        .subscribe(() => {
          this.messageService.add({
            severity: 'success',
            summary: 'Updated',
            detail: 'Station updated'
          });
          this.loadStations();
        });
    } else {
      this.stationService.createStation(this.station)
        .subscribe(() => {
          this.messageService.add({
            severity: 'success',
            summary: 'Created',
            detail: 'Station created'
          });
          this.loadStations();
        });
    }

    this.stationDialog = false;
    this.station = {} as Station;
  }

 deleteStation(station: Station) {
  this.stationService.deleteStation(station.id!).subscribe(() => {
    this.messageService.add({
      severity: 'success',
      summary: 'Deleted',
      detail: 'Station deleted'
    });

    this.loadStations();
  });
}

  confirmDelete() {
    if (this.station.id) {
      this.stationService.deleteStation(this.station.id)
        .subscribe(() => {
          this.loadStations();
        });
    }
    this.deleteStationDialog = false;
  }
test() {
  console.log("CLICK WORKS");
  alert("CLICK WORKS");
}
 deleteSelectedStations() {
  if (!this.selectedStations || this.selectedStations.length === 0) {
    this.messageService.add({
      severity: 'warn',
      summary: 'Warning',
      detail: 'No stations selected'
    });
    return;
  }

  this.deleteStationsDialog = true;
}

confirmDeleteSelected() {

  const ids = this.selectedStations
    .filter(s => s.id)
    .map(s => s.id!);

  if (ids.length === 0) return;

  import('rxjs').then(rxjs => {
    rxjs.forkJoin(
      ids.map(id => this.stationService.deleteStation(id))
    ).subscribe(() => {

      this.messageService.add({
        severity: 'success',
        summary: 'Deleted',
        detail: 'Stations deleted successfully'
      });

      this.selectedStations = [];
      this.deleteStationsDialog = false;
      this.loadStations();
    });
  });
}
  getStatusClass(status: any): string {
    if (!status) return '';
    return 'status-' + status.toString().toLowerCase();
  }

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
  }
}