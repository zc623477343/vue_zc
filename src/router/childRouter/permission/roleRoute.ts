import type { RouteLocationNormalized } from 'vue-router'


const permissionConfigRoute = [
    {
        path: '/permission/role/',
        name: 'permissionRole',
        component: () => import('@/views/permission/role/indexC.vue'),
        meta: {
            title: '角色配置',
        }
    },
    {
        path: '/permission/config/new/',
        name: 'permissionRoleADD',
        component: () => import('@/views/permission/role/newC.vue'),
        meta: {
            title: '新增角色配置',
            hidden: true
        }
    },
    {
        path: '/permission/config/new/:id(\\d+)/',
        name: 'permissionRoleEDIT',
        component: () => import('@/views/permission/role/newC.vue'),
        meta: {
            title: '编辑角色配置',
            hidden: true
        },
        props: (route: RouteLocationNormalized)  => ({
            id: Number(route.params.id) // 在这里转换为数字
        })
    },
]

export default permissionConfigRoute;
