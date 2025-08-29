import { reactive } from 'vue';
import type { Env } from '@chehejia/fed-cli-auth';
import type { LayoutSidebarProp, LayoutTopMenuProp, LayoutThemeProp } from '@chehejia/liui-pro-next';

interface Config {
  name: string;
  hasLayout: boolean;
  env?: () => Env;
  loginSystem: boolean;
  auth: boolean;
  watermark: boolean;
  layout: {
    sidebarType: LayoutSidebarProp;
    topMenu: LayoutTopMenuProp;
    theme: LayoutThemeProp;
  };
}
const config: Config = reactive({
  //   env: function (): Env {
  //     // 正常是通过域名来判断环境的，可以覆盖默认逻辑，也可以写死一个环境用于调试。
  //     return 'ontest';
  //   },
  name: '工厂管理系统',
  hasLayout: true,
  loginSystem: true, // 是否使用 IDaaS 登录系统
  auth: true, // 是否使用权限系统（控制菜单显示）
  watermark: true,
  layout: {
    sidebarType: 'large',
    topMenu: true, // 菜单显示在顶部还是左侧
    theme: 'dark',
  },
});

export default config;
