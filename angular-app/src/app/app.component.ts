import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { HeadloService } from './headlo.service'

@Component({
  selector: 'app-root',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],  // allows <headlo-auth-button> and other custom elements
  template: `
    <div style="max-width:640px;margin:40px auto;padding:0 24px;font-family:sans-serif">
      <h2 style="font-size:14px;font-weight:600">Headlo Angular Example</h2>

      <div style="background:#fff;border:1px solid #e8e5df;border-radius:10px;padding:20px 24px;margin-top:16px">
        <div style="font-size:13px;font-weight:700;margin-bottom:12px">PROP Component</div>
        <div style="font-size:12px;color:#8a8a80;margin-bottom:12px">
          Custom elements register globally — use them anywhere once loaded.
        </div>
        <button (click)="loadBundle()" [disabled]="loaded || loading"
          style="padding:8px 14px;background:#1a1a18;color:#faf9f6;border:none;border-radius:6px;font-size:12px;cursor:pointer">
          {{ loading ? 'Loading…' : loaded ? '✓ Loaded' : 'Load headlo-auth-button' }}
        </button>
        <div *ngIf="loaded" style="margin-top:16px;padding:14px;background:#f5f2eb;border-radius:8px">
          <headlo-auth-button></headlo-auth-button>
        </div>
        <pre *ngIf="error" style="color:#991b1b;font-size:12px">{{ error }}</pre>
      </div>

      <div style="background:#fff;border:1px solid #e8e5df;border-radius:10px;padding:20px 24px;margin-top:16px">
        <div style="font-size:13px;font-weight:700;margin-bottom:12px">PROP Service</div>
        <button (click)="fetchManifest()" [disabled]="loading"
          style="padding:8px 14px;background:#1a1a18;color:#faf9f6;border:none;border-radius:6px;font-size:12px;cursor:pointer">
          service('headlo-auth', 'v1').manifest()
        </button>
        <pre *ngIf="manifest" style="margin-top:12px;background:#111;color:#e8e8e8;border-radius:8px;padding:12px;font-size:11px;overflow:auto">{{ manifest }}</pre>
      </div>
    </div>
  `,
})
export class AppComponent implements OnInit {
  loaded  = false
  loading = false
  error:    string | null = null
  manifest: string | null = null

  constructor(private headlo: HeadloService) {}

  ngOnInit() {}

  async loadBundle() {
    this.loading = true
    this.error   = null
    try {
      const url = this.headlo.component('headlo-auth-button').bundleUrl()
      await import(/* @vite-ignore */ url)
      this.loaded = true
    } catch (e) {
      this.error = String(e)
    } finally {
      this.loading = false
    }
  }

  async fetchManifest() {
    this.loading  = true
    this.manifest = null
    try {
      const json   = await this.headlo.service('headlo-auth', 'v1').manifest()
      this.manifest = JSON.stringify(json, null, 2)
    } catch (e) {
      this.manifest = String(e)
    } finally {
      this.loading = false
    }
  }
}
