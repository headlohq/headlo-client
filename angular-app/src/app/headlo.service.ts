import { Injectable } from '@angular/core'
import { createService } from 'headlo'

@Injectable({ providedIn: 'root' })
export class HeadloService {
  private prop = createService({
    publishableKey: (window as Record<string, unknown>)['__HEADLO_PROP_KEY'] as string ?? '',
    url:            (window as Record<string, unknown>)['__HEADLO_API_URL']  as string ?? '',
  })

  component(slug: string) {
    return this.prop.component(slug)
  }

  service(slug: string, version: string) {
    return this.prop.service(slug, version)
  }
}
