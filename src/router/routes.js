import BlankLayout from 'src/layouts/BlankLayout.vue'

const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [],
  },
  {
    path: '/form',
    component: BlankLayout,
    children: [{ path: '', component: () => import('src/pages/formPage.vue') }],
  },
  {
    path: '/AiChat',
    component: BlankLayout,
    children: [{ path: '', component: () => import('src/pages/AiChat.vue') }],
  },
  {
    path: '/Welcome',
    component: BlankLayout,
    children: [{ path: '', component: () => import('src/pages/WelcomePage.vue') }],
  },
  {
    path: '/summary',
    component: BlankLayout,
    children: [
      { path: '', name: 'SummaryPage', component: () => import('src/pages/summaryPage.vue') },
    ],
  },
  {
    path: '/photos',
    component: BlankLayout,
    children: [{ path: '', component: () => import('src/pages/profilePhoto.vue') }],
  },
  {
    path: '/profile',
    component: BlankLayout,
    children: [{ path: '', component: () => import('src/pages/profilePage.vue') }],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
