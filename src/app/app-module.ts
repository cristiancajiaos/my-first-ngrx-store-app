import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Layout } from './layout/layout';
import { NgrxCounter } from './layout/ngrx-counter/ngrx-counter';
import { provideStore } from '@ngrx/store';
import { counterReducer } from './ngrx/counter.reducer';

@NgModule({
  declarations: [App, Layout, NgrxCounter],
  imports: [BrowserModule, AppRoutingModule, NgbModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideStore({count: counterReducer})],
  bootstrap: [App],
})
export class AppModule {}
