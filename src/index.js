
export default {
  async fetch(request, env, ctx) {
    return new Response("生死狙击监控服务已启动", {
      headers: {
        "content-type": "text/plain; charset=utf-8"
      }
    });
  },

  async scheduled(event, env, ctx) {
    console.log("监控任务执行：", new Date().toISOString());
  }
};
