import { Routes } from '@angular/router';

export const routes: Routes = [

    {path:'',redirectTo:'home' ,pathMatch:"full"},
    {path:'home' ,loadComponent:()=>import('./components/main/main').then((c)=>c.Main),title:"الرئيسية"},
    {path:'blog' ,loadComponent:()=>import('./components/blog/blog').then((c)=>c.Blog),title:"المدونة"},
    {path:'aboutus' ,loadComponent:()=>import('./components/about-us/about-us').then((c)=>c.AboutUs),title:"من نحن"},
    {path:"**",loadComponent:()=>import('./components/not-found/not-found').then((c)=>c.NotFound),title:"يعتذر العثور"}
];
