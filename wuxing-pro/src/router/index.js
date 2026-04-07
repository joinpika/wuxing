import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

/* Layout */
import Layout from '@/layout'

/**
 * Note: 路由配置项
 *
 * hidden: true                     // 当设置 true 的时候该路由不会再侧边栏出现 如401，login等页面，或者如一些编辑页面/edit/1
 * alwaysShow: true                 // 当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式--如组件页面
 *                                  // 只有一个时，会将那个子路由当做根路由显示在侧边栏--如引导页面
 *                                  // 若你想不管路由下面的 children 声明的个数都显示你的根路由
 *                                  // 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，一直显示根路由
 * redirect: noRedirect             // 当设置 noRedirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'               // 设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * query: '{"id": 1, "name": "ry"}' // 访问路由的默认传递参数
 * roles: ['admin', 'common']       // 访问路由的角色权限
 * permissions: ['a:a:a', 'b:b:b']  // 访问路由的菜单权限
 * meta : {
    noCache: true                   // 如果设置为true，则不会被 <keep-alive> 缓存(默认 false)
    title: 'title'                  // 设置该路由在侧边栏和面包屑中展示的名字
    icon: 'svg-name'                // 设置该路由的图标，对应路径src/assets/icons/svg
    breadcrumb: false               // 如果设置为false，则不会在breadcrumb面包屑中显示
    activeMenu: '/system/user'      // 当路由设置了该属性，则会高亮相对应的侧边栏。
  }
 */

// 公共路由
export const constantRoutes = [
  {
    path: '/redirect',
    component: Layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect')
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/login'),
    hidden: true
  },
  {
    path: '/register',
    component: () => import('@/views/register'),
    hidden: true
  },
  {
    path: '/404',
    component: () => import('@/views/error/404'),
    hidden: true
  },
  {
    path: '/401',
    component: () => import('@/views/error/401'),
    hidden: true
  },
  {
    path: '',
    component: Layout,
    redirect: 'index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/index'),
        name: 'Index',
        meta: { title: '首页', icon: 'dashboard', affix: true }
      }
    ]
  },
  {
    path: '/user',
    component: Layout,
    hidden: true,
    redirect: 'noredirect',
    children: [
      {
        path: 'profile',
        component: () => import('@/views/system/user/profile/index'),
        name: 'Profile',
        meta: { title: '个人中心', icon: 'user' }
      }
    ]
  },
  {
    path: '/flowable',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'definition/model/',
        component: () => import('@/views/flowable/definition/model'),
        name: 'Model',
        meta: { title: '流程设计', icon: '' }
      }
    ]
  },
  {
    path: '/flowable',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'task/finished/detail/index',
        component: () => import('@/views/flowable/task/finished/detail/index'),
        name: 'FinishedRecord',
        meta: { title: '流程详情', icon: '' }
      }
    ]
  },
  {
    path: '/flowable',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'task/myProcess/detail/index',
        component: () => import('@/views/flowable/task/myProcess/detail/index'),
        name: 'MyProcessRecord',
        meta: { title: '流程详情', icon: '' }
      }
    ]
  },
  {
    path: '/flowable',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'task/myProcess/send/index',
        component: () => import('@/views/flowable/task/myProcess/send/index'),
        name: 'SendRecord',
        meta: { title: '流程发起', icon: '' }
      }
    ]
  },
  {
    path: '/flowable',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'task/todo/detail/index',
        component: () => import('@/views/flowable/task/todo/detail/index'),
        name: 'TodoRecord',
        meta: { title: '流程处理', icon: '' }
      }
    ]
  },
  {
    path: '/flowable',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'task/flowForm/index',
        component: () => import('@/views/flowable/task/flowForm/index'),
        name: 'FlowForm',
        meta: { title: '流程表单', icon: '' }
      }
    ]
  },
  {
    path: '/tool',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'build/index',
        component: () => import('@/views/tool/build/index'),
        name: 'FormBuild',
        meta: { title: '表单配置', icon: '' }
      }
    ]
  },
  {
    path: '/basicInfo/customerDetail',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id(\\d+)',
        component: () => import('@/views/basicInfo/customer/customerDetail'),
        name: 'CustomerDetail',
        meta: { title: '客户详情', activeMenu: '/basicInfo/customerDetail' }
      }
    ]
  },
  // 销售下单
  {
    path: '/salesManagement/orderInventory',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id(\\d+)',
        component: () => import('@/views/salesManagement/orderInventory'),
        name: 'OrderInventory',
        meta: { title: '销售下单', activeMenu: '/salesManagement/orderInventory' }
      }
    ]
  },
  // 订单开票-开票记录（作为Tab页打开）
  {
    path: '/salesManagement/orderInvoicingRecord',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index',
        component: () => import('@/views/salesOthers/orderInvoicing/invoiceRecord'),
        name: 'OrderInvoicingRecordTab',
        meta: { title: '开票记录', activeMenu: '/salesManagement/orderInvoicing' }
      }
    ]
  },
  {
    path: '/salesManagement/orderDetail',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id(\\d+)',
        component: () => import('@/views/salesManagement/orderList/orderDetail'),
        name: 'OrderDetail',
        meta: { title: '订单详情', activeMenu: '/salesManagement/orderDetail' }
      }
    ]
  },
  {
    path: '/salesManagement/orderApproval',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id(\\d+)',
        component: () => import('@/views/salesManagement/orderApproval'),
        name: 'OrderApproval',
        meta: { title: '订单审批', activeMenu: '/salesManagement/orderApproval' }
      }
    ]
  },
  {
    path: '/salesOthers/shippingDetails',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id',
        component: () => import('@/views/salesOthers/salesDelivery/shippingDetails'),
        name: 'ShippingDetails',
        meta: { title: '新增发货', activeMenu: '/salesOthers/salesDelivery' }
      }
    ]
  },
  {
    path: '/salesOthers/accountInfo',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id',
        component: () => import('@/views/salesOthers/salesAccount/accountInfo'),
        name: 'AccountInfo',
        meta: { title: '发起结算', activeMenu: '/salesOthers/salesAccount' }
      }
    ]
  },
  {
    path: '/procurement/warehousingInfo',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id',
        component: () => import('@/views/procurement/warehousing/warehousingInfo'),
        name: 'WarehousingInfo',
        meta: { title: '采购入库详情', activeMenu: '/procurement/warehousingInfo' }
      }
    ]
  },
  {
    path: '/inventory/checkPurchase',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id',
        component: () => import('@/views/inventory/allocation/checkPurchase'),
        name: 'checkPurchase',
        meta: { title: '库存调拨详情', activeMenu: '/inventory/checkPurchase' }
      }
    ]
  },
  {
    path: '/procurement/addWarehousing',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id',
        component: () => import('@/views/procurement/addWarehousing'),
        name: 'AddWarehousing',
        meta: { title: '新增采购入库', activeMenu: '/procurement/addWarehousing' }
      }
    ]
  },
  {
    path: '/procurement/addPaymentInfo',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id',
        component: () => import('@/views/procurement/payment/addPaymentInfo'),
        name: 'AddPaymentInfo',
        meta: { title: '采购付款申请', activeMenu: '/procurement/payment/addPaymentInfo' }
      }
    ]
  },
  {
    path: '/inventory/addAllocation',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id',
        component: () => import('@/views/inventory/allocation/addAllocation'),
        name: 'Allocation',
        meta: { title: '新增库存调拨', activeMenu: '/inventory/addAllocation' }
      }
    ]
  },
  {
    path: '/procurement/applyInfoWare',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index/:id',
        component: () => import('@/views/procurement/apply/applyInfoWare'),
        name: 'ApplyInfoWare',
        meta: { title: '新增下推入库', activeMenu: '/procurement/applyInfoWare' }
      }
    ]
  },
]

// 动态路由，基于用户权限动态去加载
export const dynamicRoutes = [
  {
    path: '/system/user-auth',
    component: Layout,
    hidden: true,
    permissions: ['system:user:edit'],
    children: [
      {
        path: 'role/:userId(\\d+)',
        component: () => import('@/views/system/user/authRole'),
        name: 'AuthRole',
        meta: { title: '分配角色', activeMenu: '/system/user' }
      }
    ]
  },
  {
    path: '/system/role-auth',
    component: Layout,
    hidden: true,
    permissions: ['system:role:edit'],
    children: [
      {
        path: 'user/:roleId(\\d+)',
        component: () => import('@/views/system/role/authUser'),
        name: 'AuthUser',
        meta: { title: '分配用户', activeMenu: '/system/role' }
      }
    ]
  },
  {
    path: '/system/dict-data',
    component: Layout,
    hidden: true,
    permissions: ['system:dict:list'],
    children: [
      {
        path: 'index/:dictId(\\d+)',
        component: () => import('@/views/system/dict/data'),
        name: 'Data',
        meta: { title: '字典数据', activeMenu: '/system/dict' }
      }
    ]
  },
  {
    path: '/monitor/job-log',
    component: Layout,
    hidden: true,
    permissions: ['monitor:job:list'],
    children: [
      {
        path: 'index/:jobId(\\d+)',
        component: () => import('@/views/monitor/job/log'),
        name: 'JobLog',
        meta: { title: '调度日志', activeMenu: '/monitor/job' }
      }
    ]
  },
  {
    path: '/tool/gen-edit',
    component: Layout,
    hidden: true,
    permissions: ['tool:gen:edit'],
    children: [
      {
        path: 'index/:tableId(\\d+)',
        component: () => import('@/views/tool/gen/editTable'),
        name: 'GenEdit',
        meta: { title: '修改生成配置', activeMenu: '/tool/gen' }
      }
    ]
  }
]

// 防止连续点击多次路由报错
const routerPush = Router.prototype.push
const routerReplace = Router.prototype.replace
// push
Router.prototype.push = function push(location) {
  return routerPush.call(this, location).catch(err => err)
}
// replace
Router.prototype.replace = function push(location) {
  return routerReplace.call(this, location).catch(err => err)
}

export default new Router({
  mode: 'history', // 去掉url中的#
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes
})
