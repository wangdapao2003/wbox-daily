# WBOX 每日点播订阅

在 WBOX 的 TVBox 订阅管理中添加以下在线地址。

```
https://raw.githubusercontent.com/wangdapao2003/wbox-daily/main/output/wbox.json
```

北京时间每天 06:37 计划执行，实际时间可能延迟。可在 [Actions](../../actions/workflows/daily.yml) 手动运行。客户端如未自动同步，请刷新订阅。查看[检查结果](output/status.json)，fresh 为 false 表示使用上一次的副本。时间为 UTC。

[来源](https://github.com/junhong044/tvbox-ysc-config) 为第三方每日镜像。仅合并点播站点和解析配置。若插件不兼容，可将地址末尾的 wbox.json 换成以下任一文件，单独导入。

- 王二小 `wangerxiao.json`
- 小盒子 4K `4k.json`
- 老刘备 `laoliubei.json`

支持多仓的客户端也可使用 `sources.json`。本仓库仅检查配置结构，未验证第三方插件安全、正片可播性、授权或分辨率。客户端可能加载远程代码，仅在信任来源时使用。请勿提交个人令牌或登录凭据。
