import type { RouteLocationNormalized } from 'vue-router'


const diagnosticRelationRoute = [
    {
        path: '/diagnostic/relation/',
        name: 'DiagnosticRelation',
        component: () => import('@/views/ErrorPage.vue'),
        meta: {
            title: '诊断关系',
        }
    },
    {
        path: '/diagnostic/relation/new/',
        name: 'DiagnosticRelationADD',
        component: () => import('@/views/ErrorPage.vue'),
        meta: {
            title: '新增诊断关系',
            hidden: true
        }
    },
    {
        path: '/diagnostic/relation/new/:id(\\d+)/',
        name: 'DiagnosticRelationEDIT',
        component: () => import('@/views/ErrorPage.vue'),
        meta: {
            title: '编辑诊断关系',
            hidden: true
        },
        props: (route: RouteLocationNormalized) => ({
            id: Number(route.params.id) // 在这里转换为数字
        })
    },
]

export default diagnosticRelationRoute;
