import type { RouteLocationNormalized } from 'vue-router'


const diagnosticConfigRoute = [
    {
        path: '/diagnostic/config/',
        name: 'DiagnosticConfig',
        component: () => import('@/views/ErrorPage.vue'),
        meta: {
            title: '诊断配置',
        }
    },
    {
        path: '/diagnostic/config/new/',
        name: 'DiagnosticConfigADD',
        component: () => import('@/views/ErrorPage.vue'),
        meta: {
            title: '新增诊断配置',
            hidden: true
        }
    },
    {
        path: '/diagnostic/config/new/:id(\\d+)/',
        name: 'DiagnosticConfigEDIT',
        component: () => import('@/views/ErrorPage.vue'),
        meta: {
            title: '编辑诊断配置',
            hidden: true
        },
        props: (route: RouteLocationNormalized)  => ({
            id: Number(route.params.id) // 在这里转换为数字
        })
    },
]

export default diagnosticConfigRoute;
