import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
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
import { ProjetoserraComponent } from './pages/projects/projetoserra/projetoserra.component';
import { ProjetoSerraCollection2026Component } from './pages/projects/projeto-serra-collection-2026/projeto-serra-collection-2026.component';
import { LavradaComponent } from './pages/projects/lavrada/lavrada.component';
import { SofAutumn2026Component } from './pages/projects/sof-autumn-2026/sof-autumn-2026.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'gravel-birds', component: GravelBirdsComponent },
  { path: 'ala-planalto', component: AlaPlanaltoComponent },
  { path: 'soajo-outdoor-fest-2026', component: SoajoOutdoorFestComponent },
  { path: 'soajo-outdoor-fest-autumn-2026', component: SofAutumn2026Component },
  { path: 'lapland', component: LaplandComponent },
  { path: 'heading-southwest', component: HswComponent },
  { path: 'cafe-central', component: CafeCentralComponent },
  { path: 'weddings', component: WeddingsComponent },
  { path: 'refugio-carrascal', component: CarrascalComponent },
  { path: 'autalantis', component: AutalantisComponent },
  { path: 'about', component: AboutComponent },
  { path: 'projetoserra', component: ProjetoserraComponent },
  { path: 'projetoserra-collection-2026', component: ProjetoSerraCollection2026Component },
  { path: 'lavrada-semeada-trigo-centeio', component: LavradaComponent },
  { path:'',redirectTo:'/', pathMatch: 'full' }
]
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
