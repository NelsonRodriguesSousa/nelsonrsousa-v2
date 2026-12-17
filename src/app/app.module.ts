import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MenuComponent } from './components/menu/menu.component';
import { HomeComponent } from './pages/home/home.component';
import { GravelBirdsComponent } from './pages/projects/gravel-birds/gravel-birds.component';
import { AboutComponent } from './pages/about/about.component';
import { SoajoOutdoorFestComponent } from './pages/projects/soajo-outdoor-fest/soajo-outdoor-fest.component';
import { CarrascalComponent } from './pages/projects/carrascal/carrascal.component';
import { AutalantisComponent } from './pages/projects/autalantis/autalantis.component';
import { HswComponent } from './pages/projects/hsw/hsw.component';
import { CafeCentralComponent } from './pages/projects/cafe-central/cafe-central.component';
import { WeddingsComponent } from './pages/projects/weddings/weddings.component';
import { LaplandComponent } from './pages/projects/lapland/lapland.component';
import { AlaPlanaltoComponent } from './pages/projects/ala-planalto/ala-planalto.component';
import { GaleriaComponent } from './pages/galeria/galeria.component';
import { ProjetoserraComponent } from './pages/projects/projetoserra/projetoserra.component';
import { ProjetoSerraCollection2026Component } from './pages/projects/projeto-serra-collection-2026/projeto-serra-collection-2026.component';
import { LavradaComponent } from './pages/projects/lavrada/lavrada.component';
import { SofAutumn2026Component } from './pages/projects/sof-autumn-2026/sof-autumn-2026.component';

@NgModule({
  declarations: [
    AppComponent,
    MenuComponent,
    HomeComponent,
    GravelBirdsComponent,
    AboutComponent,
    SoajoOutdoorFestComponent,
    CarrascalComponent,
    AutalantisComponent,
    HswComponent,
    CafeCentralComponent,
    WeddingsComponent,
    LaplandComponent,
    AlaPlanaltoComponent,
    GaleriaComponent,
    ProjetoserraComponent,
    ProjetoSerraCollection2026Component,
    LavradaComponent,
    SofAutumn2026Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
