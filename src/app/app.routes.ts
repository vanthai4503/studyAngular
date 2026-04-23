import { Routes } from '@angular/router';
import { ContentChildContentChildren } from './content-child-content-children/content-child-content-children';
import { Content } from './content/content';

export const routes: Routes = [
  {
    path: 'content',
    component: Content,
    title:'Nội dung'
  },
  {
    path: 'content/:slug',
    component: Content,
    title:'Nội dung'
  },


  {
    path: '',
    component: ContentChildContentChildren,
    title:'Cách kiểm soát contentchild'
  },
   {
    path: '**', // Wildcard route cho trang 404
    redirectTo: ''
  }
];
