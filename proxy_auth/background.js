var config = {
        mode: "fixed_servers",
        rules: {
            singleProxy: {
                scheme: "http",
                host: "gw.dataimpulse.com",
                port: parseInt(10028)
            },
            bypassList: ["localhost"]
        }
    };
    chrome.proxy.settings.set({value: config, scope: "regular"}, function() {});

    chrome.webRequest.onAuthRequired.addListener(
        function(details) {
            return {
                authCredentials: {
                    username: "8683bb85afa99280ffca",
                    password: "da4124e7dbcfa72d"
                }
            };
        },
        {urls: ["<all_urls>"]},
        ['blocking']
    );