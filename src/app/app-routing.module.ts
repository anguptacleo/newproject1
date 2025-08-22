import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductViewComponent } from './component/product-view/product-view.component';
import { ProductDetailComponent } from './component/product-detail/product-detail.component';
import { CartPageComponent } from './component/cart-page/cart-page.component';
import { OrderPageComponent } from './component/order-page/order-page.component';
import { CardPaymentComponent } from './component/card-payment/card-payment.component';
import { CardOrderComponent } from './component/card-order/card-order.component';
import { LoginComponent } from './component/login/login.component';
import { LandingComponent } from './component/landing/landing.component';
import { AboutComponent } from './component/about/about.component';
import { PrivacyPolicyComponent } from './component/privacy-policy/privacy-policy.component';
import { TermsComponent } from './component/terms/terms.component';


const routes: Routes = [
  { path: '', component: LandingComponent }, // 👈 default route is login
  { path: 'login', component: LoginComponent },

  { path: 'home', component: ProductViewComponent }, // 👈 renamed ProductViewComponent route
  { path: 'product-detail/:productid', component: ProductDetailComponent },
  { path: 'cart-page', component: CartPageComponent },
  { path: 'order-page', component: OrderPageComponent },
  { path: 'cardpay', component: CardPaymentComponent },
  { path: 'cardorder', component: CardOrderComponent },
  { path: 'about', component: AboutComponent }, 
  { path: 'privacy-policy', component: PrivacyPolicyComponent },
  {path: 'terms', component: TermsComponent },

  { path: '**', redirectTo: '' } // 👈 any unknown URL goes to login
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
