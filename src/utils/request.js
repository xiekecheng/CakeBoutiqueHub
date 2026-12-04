// 请求层：现阶段为 mock 模式（BASE_URL 为空，不走真实后端）。
// 切真实后端时，把 BASE_URL 改成后端域名即可，api 层再把 mock 调用换成 request()。
export const BASE_URL = "";

const TIMEOUT = 10000;

export function mockDelay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function request(options = {}) {
  const { url = "", method = "GET", data = {}, header = {} } = options;
  let token = "";
  try {
    token = uni.getStorageSync("cake_token") || "";
  } catch (e) {}

  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + url,
      method,
      data,
      timeout: TIMEOUT,
      header: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
        ...header,
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else {
          reject(new Error("请求失败：" + res.statusCode));
        }
      },
      fail: (err) => reject(err),
    });
  });
}
