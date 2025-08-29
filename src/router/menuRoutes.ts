

import permissionUserRoute from './childRouter/permission/userRoute';
import permissionRoleRoute from './childRouter/permission/roleRoute';


// 第二层路由，放在Layout的RouterView
const menuRoutes = [
  {
    path: '/default',
    name: 'default',
    component: () => import('@/views/DefaultPage.vue'),
    meta: {
      title: '首页',
    },
  },

  //用户
  {
    path: '/permission/',
    name: 'permission',
    redirect: '/permission/user/',
    meta: {
      title: "权限",
    },
    children: [
        ...permissionUserRoute,
        ...permissionRoleRoute,
    ]
  },

];


export default menuRoutes;
