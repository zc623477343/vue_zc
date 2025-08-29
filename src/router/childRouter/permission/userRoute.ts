import type { RouteLocationNormalized } from 'vue-router'


const permissionuserRoute = [
    {
        path: '/permission/user/',
        name: 'permissionUser',
        component: () => import('@/views/permission/user/indexC.vue'),
        meta: {
            title: '用户配置',
        }
    },
    {
        path: '/permission/user/new/',
        name: 'permissionUserADD',
        component: () => import('@/views/permission/user/newC.vue'),
        meta: {
            title: '新增用户配置',
            hidden: true
        }
    },
    {
        path: '/permission/user/new/:id(\\d+)/',
        name: 'permissionUserEDIT',
        component: () => import('@/views/permission/user/newC.vue'),
        meta: {
            title: '编辑用户配置',
            hidden: true
        },
        props: (route: RouteLocationNormalized)  => ({
            id: Number(route.params.id) // 在这里转换为数字
        })
    },
]

export default permissionuserRoute;
