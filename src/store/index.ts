

import { defineStore } from 'pinia';

const useStore = defineStore('store', {
  // other options...
  state: () => {
    const state = {
      loading: false,
      userInfo: {
        name: '',
        avatar: '',
        openid: '',
      },
      auth: {
        authTags: [],
      },
    };
    return state;
  },
    }
  )

export default useStore;
