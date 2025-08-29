

const diagnosticEventRoute = [
    {
        path: '/diagnostic/event/',
        name: 'DiagnosticEvent',
        component: () => import('@/views/ErrorPage.vue'),
        meta: {
            title: '诊断事件',
        }
    },
]

export default diagnosticEventRoute;
