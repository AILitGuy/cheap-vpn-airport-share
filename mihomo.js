//  Mihomo 配置覆写脚本

const MISUB_SCRIPT_VERSION = '1.2.2';

const MISUB_DEFAULT_BASE_VALUES = Object.freeze({
    'mixed-port': 7890,
    'allow-lan': false,
    'bind-address': '127.0.0.1',
    ipv6: true,
    mode: 'rule',
    'log-level': 'warning',
    'external-controller': '127.0.0.1:9090',
});

const MISUB_DEFAULT_PROFILE_VALUES = Object.freeze({
    'store-selected': true,
    'subscription-url': '',
});


const MISUB_DEFAULT_DNS_DOMESTIC = Object.freeze([
    'https://223.5.5.5/dns-query',
    'https://doh.pub/dns-query',
]);
const MISUB_DEFAULT_DNS_FOREIGN = Object.freeze([
    'https://1.1.1.1/dns-query',
    'https://dns.google/dns-query',
]);
const MISUB_DEFAULT_DNS_POLLUTED = Object.freeze([
    'https://dns.google/dns-query',
    'https://cloudflare-dns.com/dns-query',
]);

const MISUB_DEFAULT_DNS_DEFAULT_NAMESERVER = Object.freeze([
    'https://120.53.53.53/dns-query#DIRECT',
    'https://223.5.5.5/dns-query#DIRECT',
    'https://1.12.12.12/dns-query#DIRECT',
]);
const MISUB_DEFAULT_DNS_PROXY_SERVER_NAMESERVER = Object.freeze([
    'https://223.5.5.5/dns-query#DIRECT',
    'https://doh.pub/dns-query#DIRECT',
]);

const MISUB_DEFAULT_DNS_DOUYIN_NAMESERVERS = Object.freeze([
    'https://180.184.1.1/dns-query#DIRECT',
    'https://180.184.2.2/dns-query#DIRECT',
]);
const MISUB_DEFAULT_FAKE_IP_RANGE = '198.18.0.1/15';
const MISUB_DEFAULT_FAKE_IP_RANGE6 = '2001:2::1/48';
const MISUB_DEFAULT_FAKE_IP_FILTER = Object.freeze([
    'geosite:private',
    'geosite:category-ntp',
    'geosite:cn',
    '*.lan',
    '*.local',
    'localhost',
    '*.arpa',
    '+.stun.*.*',
    '+.stun.*.*.*',
    'time.*.com',
    'time.nist.gov',
    '+.push.apple.com',
]);

const MISUB_DEFAULT_STATIC_HOSTS = Object.freeze({
    'doh.pub': ['1.12.12.12', '120.53.53.53'],
    'dns.google': ['8.8.8.8', '8.8.4.4'],
    'services.googleapis.cn': 'services.googleapis.com',
});

const MISUB_CONFIG = {
    enabled: true,

    preset: 'FULL',

    mode: 'merge',

    merge: {
        strategy: 'user-first',
        dedupe: true,
        useMisubMatchWhenUserHasNone: true,
    },

    categories: {
        directWhitelist: true,
        prefix: true,
        wechat: true,
        adblock: true,
        privacy: true,
        tor: true,
        direct: true,
        ai: true,
        services: true,
        geoipCn: true,
        serviceIp: true,
        final: true,
        template: true,
        custom: true,
    },

    services: {},

    groups: {},

    groupMap: {},

    missingGroupPolicy: 'create',

    createGlobalGroup: 'builtin',

    createRegionGroups: true,

    regionOverrides: [],

    ruleProviders: {
        useMihomoMrs: true,
        mirrorGithubUrls: true,
        interval: 86400,
        pathPrefix: './ruleset/',
        urlOverrides: {},
        intervalOverrides: {},
        providerConflict: 'keep-user',
        torIpMode: 'metacubex',
        misubBaseUrl: '',
        torIpRulesToken: '',
    },

    templateRuleLevel: 'full',

    templateCreateAllGroups: true,

    relay: {
        enableDialerProxy: false,
    },

    config: {
        base: {
            enabled: true,
            mode: 'fill',
            values: {
                ...MISUB_DEFAULT_BASE_VALUES,
            },
        },

        profile: {
            enabled: true,
            mode: 'fill',
            values: {
                ...MISUB_DEFAULT_PROFILE_VALUES,
            },
        },

        dns: {
            enabled: true,
            mode: 'fill',
            policyMode: 'clean',
            domestic: [...MISUB_DEFAULT_DNS_DOMESTIC],
            foreign: [...MISUB_DEFAULT_DNS_FOREIGN],
            polluted: [...MISUB_DEFAULT_DNS_POLLUTED],
            defaultNameserver: [...MISUB_DEFAULT_DNS_DEFAULT_NAMESERVER],
            proxyServerNameserver: [...MISUB_DEFAULT_DNS_PROXY_SERVER_NAMESERVER],
            fakeIpRange: MISUB_DEFAULT_FAKE_IP_RANGE,
            fakeIpRange6: MISUB_DEFAULT_FAKE_IP_RANGE6,
            fakeIpFilter: null,
            fakeIpFilterMode: '',
            extraFakeIpFilter: [],
            proxyGroup: '',
            ruleSetPolicy: true,
            ruleSetFakeIpFilter: true,
            extraPolicies: {},
            proxyServerNameserverPolicy: {},
            cacheAlgorithm: 'arc',
            enhancedMode: 'fake-ip',
            respectRules: true,
            directNameserverFollowPolicy: true,
            overrides: {},
        },

        hosts: {
            enabled: true,
            mode: 'fill',
            includeStaticHosts: true,
            staticHosts: {
                ...MISUB_DEFAULT_STATIC_HOSTS,
            },
            customHosts: {},
        },
    },

    customRules: {
        enabled: true,
        before: [],
        after: [],
    },

    strict: false,

    verbose: true,
};

// 1. 常量与通用工具

const DEFAULT_SELECT_GROUP = '节点选择';
const DEFAULT_RELAY_GROUP = '总出口';
const AUTO_SELECT_GROUP = '自动选择';
const FALLBACK_GROUP = '故障转移';
const MANUAL_SELECT_GROUP = '手动切换';
const DIRECT_SELECT_GROUP = '直连';
const DIRECT_WHITELIST_GROUP = '直连放行';
const CHAIN_PROXY_GROUP = '链式代理';
const COMMON_NODES_GROUP = '常用节点';
const ENTRY_NODES_GROUP = '入口节点';
const LANDING_NODES_GROUP = '落地节点';
const AI_SELECT_GROUP = '智能 AI';
const TOR_SELECT_GROUP = 'Onion Routing';
const TOR_AUTO_GROUP = 'Onion Routing 自动';
const STEAM_SELECT_GROUP = 'Steam';
const STEAM_AUTO_GROUP = 'Steam 自动';
const STEAM_PREFERRED_REGIONS = Object.freeze(['日本', '新加坡', '香港', '美国']);
const AI_AUTO_GROUP = 'AI 自动';
const DNS_PROXY_GROUP = 'DNS 出口';

const SPECIAL_OUTBOUND_NAMES = Object.freeze([
    'DIRECT',
    'REJECT',
    'REJECT-DROP',
    'PASS',
    'COMPATIBLE',
    'ANY',
]);
const SPECIAL_OUTBOUND_SET = new Set(SPECIAL_OUTBOUND_NAMES);

function isPlainObject(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function cloneValue(value) {
    if (Array.isArray(value)) {
        return value.map(cloneValue);
    }
    if (isPlainObject(value)) {
        const out = {};
        Object.keys(value).forEach((key) => {
            out[key] = cloneValue(value[key]);
        });
        return out;
    }
    return value;
}

function mergeRuntimeConfig(base, override) {
    if (!isPlainObject(override)) {
        return cloneValue(base);
    }
    const result = cloneValue(base);
    Object.keys(override).forEach((key) => {
        const value = override[key];
        if (isPlainObject(value) && isPlainObject(result[key])) {
            result[key] = mergeRuntimeConfig(result[key], value);
        } else {
            result[key] = cloneValue(value);
        }
    });
    return result;
}

function logInfo(config, message) {
    if (config && config.verbose && typeof console !== 'undefined' && console.log) {
        console.log(`[MiSub Rules] ${message}`);
    }
}

function logWarn(config, message) {
    if (config && config.verbose && typeof console !== 'undefined' && console.warn) {
        console.warn(`[MiSub Rules] ${message}`);
    }
}

function splitTopLevel(input) {
    const text = String(input || '');
    const parts = [];
    let depth = 0;
    let current = '';
    for (let i = 0; i < text.length; i += 1) {
        const char = text[i];
        if (char === '(') {
            depth += 1;
            current += char;
        } else if (char === ')') {
            depth = Math.max(0, depth - 1);
            current += char;
        } else if (char === ',' && depth === 0) {
            parts.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    parts.push(current);
    return parts;
}

function splitCommaSimple(input) {
    return String(input || '')
        .split(',')
        .map((part) => part.trim());
}

function hasBalancedParens(text) {
    let depth = 0;
    for (let i = 0; i < text.length; i += 1) {
        if (text[i] === '(') {
            depth += 1;
        } else if (text[i] === ')') {
            depth -= 1;
            if (depth < 0) {
                return false;
            }
        }
    }
    return depth === 0;
}


const PINNED_RULE_REVISIONS = Object.freeze({
    ACL4SSR: '433381ebc4b1de59350fa8bed2a04a888228f801',
    BLACKMATRIX: '538b8a79532c44dfbcb8e694d2f43e753c60b157',
});

const ACL4SSR_BASE = `https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@${PINNED_RULE_REVISIONS.ACL4SSR}`;
const BLACKMATRIX_BASE = `https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@${PINNED_RULE_REVISIONS.BLACKMATRIX}`;
const ADBLOCK_CDN_BASE = 'https://cdn.jsdelivr.net/gh/217heidai/adblockfilters@main/rules';
const BETT_RULES_BASE = 'https://cdn.jsdelivr.net/gh/appshubcc/bett-rules@meta';
const MYCLASH_DOMESTIC_RULESET_BASE = 'https://fastly.jsdelivr.net/gh/appshubcc/bett-rules@meta/geo';
const MIHOMO_GEOSITE_BASE = 'https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite';
const MIHOMO_GEOIP_BASE = 'https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip';

const AI_SERVICE_RULES = Object.freeze([
    {
        id: 'openai',
        name: 'OpenAI',
        domains: [
            'openai.com',
            'chatgpt.com',
            'oaistatic.com',
            'oaiusercontent.com',
            'auth0.openai.com',
        ],
    },
    {
        id: 'claude',
        name: 'Claude',
        domains: [
            'anthropic.com',
            'claude.ai',
            'claude.com',
            'claudeusercontent.com',
            'anthropicusercontent.com',
        ],
    },
    {
        id: 'gemini',
        name: 'Gemini',
        domains: [
            'gemini.google.com',
            'aistudio.google.com',
            'generativelanguage.googleapis.com',
            'ai.google.dev',
            'makersuite.google.com',
        ],
    },
    {
        id: 'duckai',
        name: 'Duck.ai',
        domains: ['duck.ai'],
    },
    {
        id: 'copilot',
        name: 'Copilot',
        domains: ['copilot.microsoft.com', 'githubcopilot.com', 'api.githubcopilot.com'],
    },
    { id: 'grok', name: 'Grok', domains: ['x.ai', 'grok.com', 'grok.x.com'] },
    { id: 'perplexity', name: 'Perplexity', domains: ['perplexity.ai', 'pplx.ai'] },
    { id: 'mistral', name: 'Mistral', domains: ['mistral.ai'] },
    {
        id: 'deepseek',
        name: 'DeepSeek',
        domains: ['deepseek.com', 'chat.deepseek.com', 'api.deepseek.com'],
    },
]);

const AI_EXTRA_DOMAIN_SUFFIXES = Object.freeze([
    'poe.com',
    'character.ai',
    'huggingface.co',
    'replicate.com',
    'openrouter.ai',
    'groq.com',
    'cohere.com',
]);

const WECHAT_PROXY_DOMAINS = Object.freeze([
    'short.weixin.qq.com',
    'dns.weixin.qq.com.cn',
    'long.weixin.qq.com',
    'extshort.weixin.qq.com',
]);

const MISUB_RULE_SECTIONS = {
    directWhitelist: {
        category: 'directWhitelist',
        source: 'builtin-rules-provider.js > PRIORITY_RULE_LINES',
        mainPlaceholder: false,
        lines: ['RULE-SET,DirectWhitelist,直连放行'],
    },
    prefix: {
        category: 'prefix',
        source: 'builtin-rules-provider.js > PREFIX_RULE_LINES',
        mainPlaceholder: true,
        lines: [
            'DOMAIN-REGEX,^translate-[^.]+\\.googleapis\\.com$,@MAIN@',
            'DOMAIN-SUFFIX,translate.google.com,@MAIN@',
            'DOMAIN-SUFFIX,translate.googleapis.com,@MAIN@',
            'DOMAIN-SUFFIX,translate.googleusercontent.com,@MAIN@',
            'DOMAIN-SUFFIX,translate.goog,@MAIN@',
            'DOMAIN,translate.yandex.net,@MAIN@',
            'DOMAIN,api.interpreter.caiyunai.com,@MAIN@',
            'RULE-SET,private,DIRECT',
            'RULE-SET,geolocation-cn,DIRECT',
            'RULE-SET,games_cn,DIRECT',
            'RULE-SET,games_download_cn,DIRECT',
            'RULE-SET,synology,DIRECT',
            'RULE-SET,nvidia_cn,DIRECT',
            'RULE-SET,apple_cn,DIRECT',
            'RULE-SET,microsoft_cn,DIRECT',
        ],
    },
    wechat: {
        category: 'wechat',
        source: 'builtin-rules-provider.js > WECHAT_PROXY_DOMAINS',
        mainPlaceholder: true,
        lines: WECHAT_PROXY_DOMAINS.map((domain) => `DOMAIN,${domain},@MAIN@`),
    },
    adblock: {
        category: 'adblock',
        source: 'builtin-rules-provider.js > RULE_SETS.FULL/RELAY',
        mainPlaceholder: false,
        lines: ['RULE-SET,ADBLOCK,广告过滤'],
    },
    privacy: {
        category: 'privacy',
        source: 'builtin-rules-provider.js > RULE_SETS.FULL/RELAY',
        mainPlaceholder: false,
        lines: ['RULE-SET,PrivacyProtection,隐私防护'],
    },
    tor: {
        category: 'tor',
        source: 'builtin-rules-provider.js > TOR_RULE_LINES',
        mainPlaceholder: false,
        lines: [
            'DOMAIN-SUFFIX,onion,Onion Routing',
            'DOMAIN-SUFFIX,torproject.org,Onion Routing',
            'DOMAIN-SUFFIX,torproject.net,Onion Routing',
            'DOMAIN-SUFFIX,torbrowser.org,Onion Routing',
            'DOMAIN-SUFFIX,bridges.torservers.net,Onion Routing',
            'DOMAIN-SUFFIX,tor2web.org,Onion Routing',
            'DOMAIN-SUFFIX,onion.link,Onion Routing',
            'DOMAIN-SUFFIX,onion.ws,Onion Routing',
            'DOMAIN-SUFFIX,onion.to,Onion Routing',
            'RULE-SET,TOR,Onion Routing',
            'RULE-SET,TOR_IP,Onion Routing',
            'PROCESS-NAME,tor,Onion Routing',
            'PROCESS-NAME,tor.exe,Onion Routing',
            'PROCESS-NAME,obfs4proxy,Onion Routing',
            'PROCESS-NAME,obfs4proxy.exe,Onion Routing',
            'PROCESS-NAME,lyrebird,Onion Routing',
            'PROCESS-NAME,lyrebird.exe,Onion Routing',
            'PROCESS-NAME,meek-client,Onion Routing',
            'PROCESS-NAME,meek-client.exe,Onion Routing',
            'PROCESS-NAME,snowflake-client,Onion Routing',
            'PROCESS-NAME,snowflake-client.exe,Onion Routing',
            'PROCESS-NAME,conjure-client,Onion Routing',
            'PROCESS-NAME,conjure-client.exe,Onion Routing',
            'PACKAGE-NAME,org.torproject.android,Onion Routing',
            'PACKAGE-NAME,org.torproject.torbrowser,Onion Routing',
            'PACKAGE-NAME,org.torproject.torbrowser_alpha,Onion Routing',
        ],
    },
    direct: {
        category: 'direct',
        source: 'builtin-rules-provider.js > RULE_SETS.FULL/RELAY',
        mainPlaceholder: false,
        lines: ['RULE-SET,DIRECT,DIRECT'],
    },
    geoipCn: {
        category: 'geoipCn',
        source: 'builtin-rules-provider.js > RULE_SETS.FULL/RELAY',
        mainPlaceholder: false,
        lines: ['GEOIP,CN,DIRECT'],
    },
};

const SERVICE_RULE_DEFS = Object.freeze([
    {
        id: 'FCM',
        target: 'FCM',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,FCM,FCM'],
    },
    {
        id: 'YouTube',
        target: 'YouTube',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,YOUTUBE,YouTube'],
    },
    {
        id: 'Google',
        target: 'Google',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,GOOGLE,Google'],
        ipSource: 'SERVICE_IP_RULE_LINES',
        ipRules: ['RULE-SET,GOOGLE_IP,Google'],
    },
    {
        id: 'DuckDuckGo',
        target: 'DuckDuckGo',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,DUCKDUCKGO,DuckDuckGo'],
    },
    {
        id: 'GitHub',
        target: 'GitHub',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,GITHUB,GitHub'],
    },
    {
        id: 'Telegram',
        target: 'Telegram',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,TELEGRAM,Telegram'],
        ipSource: 'SERVICE_IP_RULE_LINES',
        ipRules: ['RULE-SET,TELEGRAM_IP,Telegram'],
    },
    {
        id: 'Apple',
        target: 'Apple',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,APPLE,Apple'],
        ipSource: 'SERVICE_IP_RULE_LINES',
        ipRules: ['RULE-SET,APPLE_IP,Apple'],
    },
    {
        id: 'Microsoft',
        target: 'Microsoft',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,MICROSOFT,Microsoft'],
        ipSource: 'SERVICE_IP_RULE_LINES',
        ipRules: ['RULE-SET,MICROSOFT_IP,Microsoft'],
    },
    {
        id: 'TikTok',
        target: 'TikTok',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,TIKTOK,TikTok'],
        ipSource: 'SERVICE_IP_RULE_LINES',
        ipRules: ['RULE-SET,TIKTOK_IP,TikTok'],
    },
    {
        id: 'Twitter',
        target: 'Twitter',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,TWITTER,Twitter'],
        ipSource: 'SERVICE_IP_RULE_LINES',
        ipRules: ['RULE-SET,TWITTER_IP,Twitter'],
    },
    {
        id: 'Reddit',
        target: 'Reddit',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,REDDIT,Reddit'],
    },
    {
        id: 'Meta',
        target: 'Meta',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,META,Meta'],
        ipSource: 'SERVICE_IP_RULE_LINES',
        ipRules: ['RULE-SET,META_IP,Meta'],
    },
    {
        id: 'Line',
        target: 'Line',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,LINE,Line'],
    },
    {
        id: 'Netflix',
        target: 'Netflix',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,NETFLIX,Netflix'],
        ipSource: 'SERVICE_IP_RULE_LINES',
        ipRules: ['RULE-SET,NETFLIX_IP,Netflix'],
    },
    {
        id: 'Emby',
        target: 'Emby',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,EMBY,Emby'],
    },
    {
        id: 'PikPak',
        target: 'PikPak',
        presets: ['FULL', 'RELAY'],
        source: 'MERGED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,PIKPAK,PikPak'],
    },
    {
        id: 'Crypto',
        target: 'Crypto',
        presets: ['FULL', 'RELAY'],
        source: 'EXTENDED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,CRYPTO,Crypto'],
    },
    {
        id: 'PayPal',
        target: 'PayPal',
        presets: ['FULL', 'RELAY'],
        source: 'EXTENDED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,PAYPAL,PayPal'],
    },
    {
        id: 'Patreon',
        target: 'Patreon',
        presets: ['FULL', 'RELAY'],
        source: 'EXTENDED_SERVICE_RULE_LINES',
        rules: ['RULE-SET,PATREON,Patreon'],
    },
    {
        id: 'Steam',
        target: STEAM_SELECT_GROUP,
        presets: ['FULL'],
        source: 'FULL_SERVICE_RULE_LINES / FULL_SERVICE_IP_RULE_LINES',
        rules: [`RULE-SET,STEAM,${STEAM_SELECT_GROUP}`],
        ipSource: 'FULL_SERVICE_IP_RULE_LINES',
        ipRules: [`RULE-SET,STEAM_IP,${STEAM_SELECT_GROUP}`],
    },
    {
        id: 'Spotify',
        target: 'Spotify',
        presets: ['FULL'],
        source: 'FULL_SERVICE_RULE_LINES / FULL_SERVICE_IP_RULE_LINES',
        rules: ['RULE-SET,SPOTIFY,Spotify'],
        ipSource: 'FULL_SERVICE_IP_RULE_LINES',
        ipRules: ['RULE-SET,SPOTIFY_IP,Spotify'],
    },
    {
        id: 'DisneyPlus',
        target: 'Disney+',
        presets: ['FULL'],
        source: 'FULL_SERVICE_RULE_LINES',
        rules: ['RULE-SET,DISNEY,Disney+'],
    },
    {
        id: 'PrimeVideo',
        target: 'Prime Video',
        presets: ['FULL'],
        source: 'FULL_SERVICE_RULE_LINES',
        rules: ['RULE-SET,PRIMEVIDEO,Prime Video'],
    },
    {
        id: 'HBOMax',
        target: 'HBO Max',
        presets: ['FULL'],
        source: 'FULL_SERVICE_RULE_LINES',
        rules: ['RULE-SET,HBO,HBO Max'],
    },
    {
        id: 'Hulu',
        target: 'Hulu',
        presets: ['FULL'],
        source: 'FULL_SERVICE_RULE_LINES',
        rules: ['RULE-SET,HULU,Hulu'],
    },
    {
        id: 'Bahamut',
        target: 'Bahamut',
        presets: ['FULL'],
        source: 'FULL_SERVICE_RULE_LINES',
        rules: ['RULE-SET,BAHAMUT,Bahamut'],
    },
    {
        id: 'StreamingMedia',
        target: '流媒体',
        presets: ['RELAY'],
        source: 'RELAY_MEDIA_RULE_LINES',
        rules: ['RULE-SET,DISNEY,流媒体'],
    },
    {
        id: 'EHentai',
        target: 'EHentai',
        presets: ['FULL', 'RELAY'],
        source: 'EHENTAI_INLINE_RULES',
        rules: [
            'DOMAIN-SUFFIX,e-hentai.org,EHentai',
            'DOMAIN-SUFFIX,exhentai.org,EHentai',
            'DOMAIN-SUFFIX,ehentai.org,EHentai',
            'DOMAIN-SUFFIX,ehgt.org,EHentai',
            'DOMAIN-SUFFIX,hath.network,EHentai',
        ],
    },
]);

const TARGET_TO_SERVICE_ID = Object.freeze(
    SERVICE_RULE_DEFS.reduce((acc, def) => {
        if (!acc[def.target]) {
            acc[def.target] = def.id;
        }
        return acc;
    }, {})
);

const SERVICE_IP_ORDER = Object.freeze([
    'Google',
    'Apple',
    'Microsoft',
    'Telegram',
    'TikTok',
    'Twitter',
    'Meta',
    'Netflix',
    'Steam',
    'Spotify',
]);

const MISUB_TEMPLATE_REGISTRY = {
    clash_misub_minimal: {
        id: 'clash_misub_minimal',
        name: 'MiSub 极简默认分流',
        target: 'clash',
        format: 'ini',
        description:
            '更偏日常使用的极简模板，仅保留主选择、自动选择、常用媒体与兜底分组，适合作为统一模板主线默认配置。',
        content: [
            '[custom]',
            'ruleset=Onion Routing,[]DOMAIN-SUFFIX,onion',
            'ruleset=Onion Routing,[]DOMAIN-SUFFIX,torproject.org',
            'ruleset=Onion Routing,[]DOMAIN-SUFFIX,torproject.net',
            'ruleset=Onion Routing,[]DOMAIN-SUFFIX,torbrowser.org',
            'ruleset=Onion Routing,[]DOMAIN-SUFFIX,bridges.torservers.net',
            'ruleset=Onion Routing,[]DOMAIN-SUFFIX,tor2web.org',
            'ruleset=Onion Routing,[]DOMAIN-SUFFIX,onion.link',
            'ruleset=Onion Routing,[]DOMAIN-SUFFIX,onion.ws',
            'ruleset=Onion Routing,[]DOMAIN-SUFFIX,onion.to',
            'ruleset=流媒体,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ProxyMedia.list',
            'ruleset=电报消息,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Telegram.list',
            'ruleset=全球直连,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ChinaDomain.list',
            'ruleset=全球直连,[]GEOIP,CN',
            'ruleset=漏网之鱼,[]FINAL',
            '',
            'custom_proxy_group=节点选择`select`[]自动选择`[]<%regionStrategyChain%>`[]手动切换`[]DIRECT',
            'custom_proxy_group=自动选择`url-test`.*`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=手动切换`select`.*',
            'custom_proxy_group=直连放行`select`[]DIRECT`[]REJECT`[]节点选择`[]手动切换',
            'custom_proxy_group=Onion Routing 自动`fallback`[]新加坡节点`[]日本节点`[]台湾节点`[]美国节点`[]德国节点`[]荷兰节点`[]芬兰节点`[]节点选择`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=Onion Routing`select`[]Onion Routing 自动`[]手动切换`[]<%allProxyGroups%>',
            'custom_proxy_group=流媒体`select`[]节点选择`[]<%regionStrategyChain%>`[]DIRECT',
            'custom_proxy_group=电报消息`select`[]节点选择`[]DIRECT',
            'custom_proxy_group=全球直连`select`[]DIRECT`[]节点选择',
            'custom_proxy_group=漏网之鱼`select`[]节点选择`[]DIRECT',
            '',
            'enable_rule_generator=true',
            'overwrite_original_rules=true',
        ].join('\n'),
    },
    clash_acl4ssr_lite: {
        id: 'clash_acl4ssr_lite',
        name: 'ACL4SSR 精简分流',
        target: 'clash',
        format: 'ini',
        description: '内置精简 ACL4SSR 分流模板，保留常用分组和核心规则，适合作为轻量默认预设。',
        content: [
            '[custom]',
            'ruleset=全球直连,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/LocalAreaNetwork.list',
            'ruleset=广告拦截,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/BanAD.list',
            'ruleset=电报消息,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Telegram.list',
            'ruleset=油管视频,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/YouTube.list',
            'ruleset=奈飞视频,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Netflix.list',
            'ruleset=节点选择,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ProxyGFWlist.list',
            'ruleset=全球直连,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ChinaDomain.list',
            'ruleset=全球直连,[]GEOIP,CN',
            'ruleset=漏网之鱼,[]FINAL',
            '',
            'custom_proxy_group=节点选择`select`[]自动选择`[]<%regionStrategyChain%>`[]手动切换`[]DIRECT',
            'custom_proxy_group=手动切换`select`.*',
            'custom_proxy_group=自动选择`url-test`[]<%regionStrategyChain%>`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=电报消息`select`[]节点选择`[]自动选择`[]DIRECT',
            'custom_proxy_group=油管视频`select`[]节点选择`[]自动选择`[]DIRECT',
            'custom_proxy_group=奈飞视频`select`[]节点选择`[]自动选择`[]DIRECT',
            'custom_proxy_group=全球直连`select`[]DIRECT`[]节点选择',
            'custom_proxy_group=广告拦截`select`[]REJECT`[]DIRECT',
            'custom_proxy_group=漏网之鱼`select`[]节点选择`[]自动选择`[]DIRECT',
            'custom_proxy_group=香港节点`url-test`(港|HK|Hong Kong|HKG)`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=日本节点`url-test`(日本|JP|Japan|Tokyo|NRT|KIX)`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=美国节点`url-test`(美|US|United States|LAX|SJC|SEA)`https://cp.cloudflare.com/generate_204`300,,100',
            '',
            'enable_rule_generator=true',
            'overwrite_original_rules=true',
        ].join('\n'),
    },
    clash_misub_media_ai: {
        id: 'clash_misub_media_ai',
        name: 'MiSub 流媒体与 AI 分流',
        target: 'clash',
        format: 'ini',
        description:
            '面向常见流媒体和 AI 服务场景的内置模板，保留自动选择、地区组和核心服务分流。',
        content: [
            '[custom]',
            'ruleset=AI 服务,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/OpenAi.list',
            'ruleset=AI 服务,https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@538b8a79532c44dfbcb8e694d2f43e753c60b157/rule/Clash/Claude/Claude.list',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,x.ai',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,xai.com',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,grok.com',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,gemini.google.com',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,aistudio.google.com',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,copilot.microsoft.com',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,api.githubcopilot.com',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,perplexity.ai',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,poe.com',
            'ruleset=AI 服务,[]DOMAIN-SUFFIX,character.ai',
            'ruleset=国内 AI,[]DOMAIN-SUFFIX,deepseek.com',
            'ruleset=国内 AI,[]DOMAIN-SUFFIX,moonshot.cn',
            'ruleset=国内 AI,[]DOMAIN-SUFFIX,yuanbao.tencent.com',
            'ruleset=国内 AI,[]DOMAIN-SUFFIX,tongyi.aliyun.com',
            'ruleset=国内 AI,[]DOMAIN-SUFFIX,qianwen.com',
            'ruleset=国内 AI,[]DOMAIN-SUFFIX,doubao.com',
            'ruleset=国内 AI,[]DOMAIN-SUFFIX,coze.cn',
            'ruleset=油管视频,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/YouTube.list',
            'ruleset=奈飞视频,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Netflix.list',
            'ruleset=电报消息,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Telegram.list',
            'ruleset=全球直连,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ChinaDomain.list',
            'ruleset=全球直连,[]GEOIP,CN',
            'ruleset=漏网之鱼,[]FINAL',
            '',
            'custom_proxy_group=节点选择`select`[]自动选择`[]<%regionStrategyChain%>`[]手动切换`[]DIRECT',
            'custom_proxy_group=自动选择`url-test`[]<%regionStrategyChain%>`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=手动切换`select`.*',
            'custom_proxy_group=AI 服务`select`[]节点选择`[]自动选择`[]美国节点`[]日本节点',
            'custom_proxy_group=国内 AI`select`[]DIRECT`[]节点选择`[]自动选择',
            'custom_proxy_group=油管视频`select`[]节点选择`[]自动选择`[]DIRECT',
            'custom_proxy_group=奈飞视频`select`[]节点选择`[]自动选择`[]DIRECT',
            'custom_proxy_group=电报消息`select`[]节点选择`[]自动选择`[]DIRECT',
            'custom_proxy_group=全球直连`select`[]DIRECT`[]节点选择',
            'custom_proxy_group=漏网之鱼`select`[]节点选择`[]自动选择`[]DIRECT',
            '',
            'enable_rule_generator=true',
            'overwrite_original_rules=true',
        ].join('\n'),
    },
    clash_acl4ssr_full: {
        id: 'clash_acl4ssr_full',
        name: 'ACL4SSR 完整分流',
        target: 'clash',
        format: 'ini',
        description: '内置完整 ACL4SSR 分流模板，适合作为 Clash 系列的高完整度规则预设。',
        content: [
            '[custom]',
            'ruleset=全球直连,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/LocalAreaNetwork.list',
            'ruleset=广告拦截,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/BanAD.list',
            'ruleset=电报消息,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Telegram.list',
            'ruleset=AI 服务,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/OpenAi.list',
            'ruleset=油管视频,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/YouTube.list',
            'ruleset=奈飞视频,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Netflix.list',
            'ruleset=Steam,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Steam.list',
            'ruleset=节点选择,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ProxyGFWlist.list',
            'ruleset=全球直连,[]GEOIP,CN',
            'ruleset=漏网之鱼,[]FINAL',
            '',
            'custom_proxy_group=节点选择`select`[]自动选择`[]<%regionStrategyChain%>`[]手动切换`[]DIRECT',
            'custom_proxy_group=手动切换`select`.*',
            'custom_proxy_group=自动选择`url-test`.*`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=AI 服务`select`[]节点选择`[]美国节点`[]新加坡节点',
            'custom_proxy_group=电报消息`select`[]节点选择`[]新加坡节点`[]香港节点',
            'custom_proxy_group=油管视频`select`[]节点选择`[]自动选择',
            'custom_proxy_group=奈飞视频`select`[]节点选择`[]自动选择',
            'custom_proxy_group=Steam`select`[]节点选择`[]DIRECT',
            'custom_proxy_group=全球直连`select`[]DIRECT',
            'custom_proxy_group=广告拦截`select`[]REJECT`[]DIRECT',
            'custom_proxy_group=漏网之鱼`select`[]节点选择`[]DIRECT',
            '',
            'enable_rule_generator=true',
            'overwrite_original_rules=true',
        ].join('\n'),
    },
    clash_exclusive_ai: {
        id: 'clash_exclusive_ai',
        name: 'MiSub 深度 AI 开发者模板',
        target: 'clash',
        format: 'ini',
        description:
            '专为 AI 开发者优化，强化 OpenAI/Claude 路由，增加固定节点漂移保护与纯净度检测引导。',
        content: [
            '[custom]',
            'ruleset=AI 核心服务,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/OpenAi.list',
            'ruleset=AI 核心服务,https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@538b8a79532c44dfbcb8e694d2f43e753c60b157/rule/Clash/Claude/Claude.list',
            'ruleset=国外媒体,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ProxyMedia.list',
            'ruleset=全球直连,[]GEOIP,CN',
            'ruleset=漏网之鱼,[]FINAL',
            '',
            'custom_proxy_group=节点选择`select`[]自动选择`[]美国节点`[]新加坡节点`[]手动切换`[]DIRECT',
            'custom_proxy_group=自动选择`url-test`.*`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=手动切换`select`.*',
            'custom_proxy_group=AI 核心服务`select`[]美国节点`[]新加坡节点`[]节点选择',
            'custom_proxy_group=国外媒体`select`[]节点选择`[]自动选择`[]DIRECT',
            'custom_proxy_group=全球直连`select`[]DIRECT',
            'custom_proxy_group=漏网之鱼`select`[]节点选择`[]自动选择`[]DIRECT',
            '',
            'enable_rule_generator=true',
            'overwrite_original_rules=true',
        ].join('\n'),
    },
    clash_game_optimized: {
        id: 'clash_game_optimized',
        name: 'MiSub 游戏加速竞技模板',
        target: 'clash',
        format: 'ini',
        description: '强化各平台游戏规则（Steam, Epic, Sony 等），优先选择低延迟线路。',
        content: [
            '[custom]',
            'ruleset=Steam,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Steam.list',
            'ruleset=Steam,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Epic.list',
            'ruleset=Steam,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Sony.list',
            'ruleset=节点选择,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ProxyGFWlist.list',
            'ruleset=全球直连,[]GEOIP,CN',
            'ruleset=漏网之鱼,[]FINAL',
            '',
            'custom_proxy_group=节点选择`select`[]自动选择`[]Steam`[]手动切换',
            'custom_proxy_group=Steam`url-test`.*`https://cp.cloudflare.com/generate_204`300,,20',
            'custom_proxy_group=自动选择`url-test`.*`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=手动切换`select`.*',
            'custom_proxy_group=全球直连`select`[]DIRECT',
            'custom_proxy_group=漏网之鱼`select`[]节点选择`[]自动选择`[]DIRECT',
            '',
            'enable_rule_generator=true',
            'overwrite_original_rules=true',
        ].join('\n'),
    },
    misub_default_custom: {
        id: 'misub_default_custom',
        name: 'MiSub 自定义规则模板默认示例',
        target: 'clash',
        format: 'ini',
        description:
            'MiSub 前端「自定义规则模板」新建时的默认内容（RuleTemplateManager.vue），保留作为独立预设。',
        content: [
            '[custom]',
            'ruleset=🎯 全球直连,[]GEOIP,CN',
            'ruleset=🎯 全球直连,[]GEOSITE,CN',
            'ruleset=🎯 全球直连,[]DOMAIN-SUFFIX,local',
            'ruleset=📲 电报消息,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Telegram.list',
            'ruleset=🤖 AI 服务,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/OpenAi.list',
            'ruleset=🎬 流媒体,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ProxyMedia.list',
            'ruleset=🛑 广告拦截,https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/BanAD.list',
            'ruleset=🐟 漏网之鱼,[]FINAL',
            '',
            'custom_proxy_group=🚀 节点选择`select`[]♻️ 自动选择`[]☑️ 手动切换`[]DIRECT',
            'custom_proxy_group=♻️ 自动选择`url-test`.*`https://cp.cloudflare.com/generate_204`300,,50',
            'custom_proxy_group=☑️ 手动切换`select`.*',
            'custom_proxy_group=📲 电报消息`select`[]🚀 节点选择`[]♻️ 自动选择`[]DIRECT',
            'custom_proxy_group=🤖 AI 服务`select`[]🚀 节点选择`[]♻️ 自动选择',
            'custom_proxy_group=🎬 流媒体`select`[]🚀 节点选择`[]♻️ 自动选择`[]DIRECT',
            'custom_proxy_group=🎯 全球直连`select`[]DIRECT`[]🚀 节点选择',
            'custom_proxy_group=🛑 广告拦截`select`[]REJECT`[]DIRECT',
            'custom_proxy_group=🐟 漏网之鱼`select`[]🚀 节点选择`[]♻️ 自动选择`[]DIRECT',
            '',
            'enable_rule_generator=true',
            'overwrite_original_rules=true',
        ].join('\n'),
    },
};

function blackmatrixServiceSource(name, folder, mihomoName) {
    return {
        name,
        clash: `${BLACKMATRIX_BASE}/rule/Clash/${folder}/${folder}.yaml`,
        clashMihomo: `${MIHOMO_GEOSITE_BASE}/${mihomoName}.mrs`,
    };
}

function serviceIpSource(name, mihomoName) {
    return {
        name,
        clash: `${BETT_RULES_BASE}/geo/geoip/${mihomoName}.yaml`,
        clashBehavior: 'ipcidr',
        clashMihomo: `${BETT_RULES_BASE}/geo/geoip/${mihomoName}.mrs`,
        clashMihomoBehavior: 'ipcidr',
    };
}

const RULE_PROVIDER_SOURCES = {
    PrivacyProtection: {
        name: 'PrivacyProtection',
        clash: 'https://www.zzmy.dpdns.org/privacy.yaml',
        note: 'MiSub 自托管隐私防护拦截规则集（classical YAML）',
    },
    ADBLOCK: {
        name: 'AdBlock',
        clash: `${BLACKMATRIX_BASE}/rule/Clash/Advertising/Advertising_Domain.yaml`,
        clashBehavior: 'domain',
        clashMihomo: `${ADBLOCK_CDN_BASE}/adblockmihomo.mrs`,
        note: 'Mihomo 使用 217heidai/adblockfilters mrs；普通 Clash 使用 blackmatrix7 YAML',
    },
    TOR: {
        name: 'Tor',
        clash: `${MIHOMO_GEOSITE_BASE}/tor.yaml`,
        clashBehavior: 'domain',
        clashMihomo: `${MIHOMO_GEOSITE_BASE}/tor.mrs`,
        note: 'MetaCubeX geosite tor 域名规则集',
    },
    TOR_IP: {
        name: 'Tor IP',
        clash: '{publicBaseUrl}/api/tor/ip-rules/clash?token={torIpRulesToken}',
        clashFallback: `${MIHOMO_GEOIP_BASE}/tor.yaml`,
        clashBehavior: 'ipcidr',
        clashMihomo: '{publicBaseUrl}/api/tor/ip-rules/clash?token={torIpRulesToken}',
        clashMihomoFallback: `${MIHOMO_GEOIP_BASE}/tor.mrs`,
        clashMihomoBehavior: 'ipcidr',
        note: 'MiSub 自托管 Tor 全量 IP 规则集；独立脚本默认回退到 MetaCubeX geoip/tor.mrs',
    },
    DIRECT: {
        name: '直连',
        clash: `${BLACKMATRIX_BASE}/rule/Clash/Direct/Direct.yaml`,
        clashMihomo: `${BETT_RULES_BASE}/geo/geosite/geolocation-cn.mrs`,
        note: '直连规则集（Mihomo 使用 bett-rules geosite/geolocation-cn.mrs）',
    },
    DirectWhitelist: {
        name: '直连放行',
        clash: 'https://www.zzmy.dpdns.org/direct.yaml',
        note: 'MiSub 自托管直连放行规则集（classical YAML，最高优先级）',
    },
    private: {
        name: '私有网络',
        clashMihomo: `${BETT_RULES_BASE}/geo/geosite/private.mrs`,
        clash: `${BLACKMATRIX_BASE}/rule/Clash/Lan/Lan.yaml`,
        note: '私有网络域名规则集',
    },
    'geolocation-cn': {
        name: '中国域名',
        clashMihomo: `${MYCLASH_DOMESTIC_RULESET_BASE}/geosite/geolocation-cn.mrs`,
        path: './ruleset/geolocation-cn.mrs',
        clash: `${ACL4SSR_BASE}/Clash/Providers/ChinaDomain.yaml`,
        note: 'MyClash 国内直连规则集（RULE-SET,geolocation-cn,DIRECT）',
    },
    games_cn: {
        name: '国内游戏',
        clashMihomo: `${MYCLASH_DOMESTIC_RULESET_BASE}/geosite/category-games@cn.mrs`,
        path: './ruleset/category-games@cn.mrs',
        note: 'MyClash 国内直连规则集（RULE-SET,games_cn,DIRECT）',
    },
    games_download_cn: {
        name: '国内游戏下载',
        clashMihomo: `${MYCLASH_DOMESTIC_RULESET_BASE}/geosite/category-game-platforms-download@cn.mrs`,
        path: './ruleset/category-game-platforms-download@cn.mrs',
        note: 'MyClash 国内直连规则集（RULE-SET,games_download_cn,DIRECT）',
    },
    synology: {
        name: 'Synology',
        clashMihomo: `${MYCLASH_DOMESTIC_RULESET_BASE}/geosite/synology.mrs`,
        path: './ruleset/synology.mrs',
        clash: `${BLACKMATRIX_BASE}/rule/Clash/Synology/Synology.yaml`,
        note: 'MyClash 国内直连规则集（RULE-SET,synology,DIRECT）',
    },
    nvidia_cn: {
        name: 'NVIDIA 国内',
        clashMihomo: `${MYCLASH_DOMESTIC_RULESET_BASE}/geosite/nvidia@cn.mrs`,
        path: './ruleset/nvidia@cn.mrs',
        note: 'MyClash 国内直连规则集（RULE-SET,nvidia_cn,DIRECT）',
    },
    apple_cn: {
        name: 'Apple 国内',
        clashMihomo: `${MYCLASH_DOMESTIC_RULESET_BASE}/geosite/apple@cn.mrs`,
        path: './ruleset/apple@cn.mrs',
        note: 'MyClash 国内直连规则集（RULE-SET,apple_cn,DIRECT）',
    },
    microsoft_cn: {
        name: 'Microsoft 国内',
        clashMihomo: `${MYCLASH_DOMESTIC_RULESET_BASE}/geosite/microsoft@cn.mrs`,
        path: './ruleset/microsoft@cn.mrs',
        note: 'MyClash 国内直连规则集（RULE-SET,microsoft_cn,DIRECT）',
    },
    TELEGRAM: blackmatrixServiceSource('Telegram', 'Telegram', 'telegram'),
    TELEGRAM_IP: serviceIpSource('Telegram IP', 'telegram'),
    APPLE: blackmatrixServiceSource('Apple', 'Apple', 'apple'),
    APPLE_IP: serviceIpSource('Apple IP', 'apple'),
    MICROSOFT: blackmatrixServiceSource('Microsoft', 'Microsoft', 'microsoft'),
    MICROSOFT_IP: serviceIpSource('Microsoft IP', 'microsoft'),
    OPENAI: blackmatrixServiceSource('OpenAI', 'OpenAI', 'openai'),
    FCM: blackmatrixServiceSource('Google FCM', 'GoogleFCM', 'googlefcm'),
    YOUTUBE: blackmatrixServiceSource('YouTube', 'YouTube', 'youtube'),
    GOOGLE: blackmatrixServiceSource('Google', 'Google', 'google'),
    GOOGLE_IP: serviceIpSource('Google IP', 'google'),
    GITHUB: blackmatrixServiceSource('GitHub', 'GitHub', 'github'),
    STEAM: blackmatrixServiceSource('Steam', 'Steam', 'steam'),
    STEAM_IP: serviceIpSource('Steam IP', 'steam'),
    TIKTOK: blackmatrixServiceSource('TikTok', 'TikTok', 'tiktok'),
    TIKTOK_IP: serviceIpSource('TikTok IP', 'tiktok'),
    TWITTER: blackmatrixServiceSource('Twitter', 'Twitter', 'twitter'),
    TWITTER_IP: serviceIpSource('Twitter IP', 'twitter'),
    REDDIT: blackmatrixServiceSource('Reddit', 'Reddit', 'reddit'),
    META: blackmatrixServiceSource('Meta', 'Facebook', 'meta'),
    META_IP: serviceIpSource('Meta IP', 'facebook'),
    LINE: blackmatrixServiceSource('Line', 'Line', 'line'),
    NETFLIX: blackmatrixServiceSource('Netflix', 'Netflix', 'netflix'),
    NETFLIX_IP: serviceIpSource('Netflix IP', 'netflix'),
    EMBY: blackmatrixServiceSource('Emby', 'Emby', 'category-emby'),
    PIKPAK: blackmatrixServiceSource('PikPak', 'PikPak', 'pikpak'),
    SPOTIFY: blackmatrixServiceSource('Spotify', 'Spotify', 'spotify'),
    SPOTIFY_IP: serviceIpSource('Spotify IP', 'spotify'),
    DISNEY: blackmatrixServiceSource('Disney+', 'Disney', 'disney'),
    PRIMEVIDEO: blackmatrixServiceSource('Prime Video', 'PrimeVideo', 'primevideo'),
    HBO: blackmatrixServiceSource('HBO', 'HBO', 'hbo'),
    HULU: blackmatrixServiceSource('Hulu', 'Hulu', 'hulu'),
    BAHAMUT: blackmatrixServiceSource('巴哈姆特', 'Bahamut', 'bahamut'),
    CRYPTO: {
        name: 'Crypto',
        clash: `${BLACKMATRIX_BASE}/rule/Clash/Cryptocurrency/Cryptocurrency.yaml`,
        note: 'MetaCubeX category-cryptocurrency.mrs 在部分网络 403，MiSub 使用 blackmatrix7 YAML',
    },
    PAYPAL: blackmatrixServiceSource('PayPal', 'PayPal', 'paypal'),
    PATREON: blackmatrixServiceSource('Patreon', 'Patreon', 'patreon'),
    DUCKDUCKGO: {
        name: 'DuckDuckGo',
        clash: `${MIHOMO_GEOSITE_BASE}/duckduckgo.yaml`,
        clashBehavior: 'domain',
        clashMihomo: `${MIHOMO_GEOSITE_BASE}/duckduckgo.mrs`,
        note: 'MetaCubeX geosite duckduckgo；duck.ai 独立 AI 规则需排在它之前',
    },
};

const QURE_ICON_BASE = 'https://cdn.jsdelivr.net/gh/aaANDkk/Qure_Style_SVG@main/icon/svg';

const COMMON_GROUP_ICON_KEYS = Object.freeze({
    [DEFAULT_SELECT_GROUP]: 'common/Proxy.svg',
    GLOBAL: 'common/Global.svg',
    [DEFAULT_RELAY_GROUP]: 'common/Global.svg',
    [AUTO_SELECT_GROUP]: 'common/Auto.svg',
    [FALLBACK_GROUP]: 'common/Bypass.svg',
    [MANUAL_SELECT_GROUP]: 'common/Static.svg',
    [DIRECT_SELECT_GROUP]: 'common/ChinaMap.svg',
    [DIRECT_WHITELIST_GROUP]: 'common/ChinaMap.svg',
    负载均衡: 'common/RoundRobin.svg',
    [DNS_PROXY_GROUP]: 'common/Proxy.svg',
    [CHAIN_PROXY_GROUP]: 'common/Proxy.svg',
    [COMMON_NODES_GROUP]: 'common/Static.svg',
    [ENTRY_NODES_GROUP]: 'common/Static.svg',
    [LANDING_NODES_GROUP]: 'common/Static.svg',
    [AI_SELECT_GROUP]: 'common/AI.svg',
    [TOR_SELECT_GROUP]: 'common/Tor.svg',
    [TOR_AUTO_GROUP]: 'common/Tor.svg',
    'AI 自动': 'common/AI.svg',
    'AI 故障转移': 'common/AI.svg',
    'AI 平台': 'common/AI.svg',
    '国内 AI': 'common/AI.svg',
    OpenAI: 'common/ChatGPT.svg',
    Claude: 'common/Claude.svg',
    Gemini: 'common/Gemini.svg',
    Copilot: 'common/Copilot.svg',
    Grok: 'common/Grok.svg',
    Perplexity: 'common/Perplexity.svg',
    Mistral: 'common/Mistral.svg',
    DeepSeek: 'common/DeepSeek.svg',
    广告过滤: 'common/AdBlock.svg',
    广告拦截: 'common/AdBlock.svg',
    隐私防护: 'common/AdBlock.svg',
    流媒体: 'common/Media.svg',
    'Disney+': 'common/Disney.svg',
    'Prime Video': 'common/PrimeVideo.svg',
    'HBO Max': 'common/HBO.svg',
    Hulu: 'common/Hulu.svg',
    Bahamut: 'common/Bahamut.svg',
    油管视频: 'common/YouTube.svg',
    奈飞视频: 'common/Netflix.svg',
    国外媒体: 'common/Media.svg',
    Apple: 'common/Apple.svg',
    Microsoft: 'common/Microsoft.svg',
    Telegram: 'common/Telegram.svg',
    电报消息: 'common/Telegram.svg',
    Spotify: 'common/Spotify.svg',
    [STEAM_SELECT_GROUP]: 'common/Steam.svg',
    [STEAM_AUTO_GROUP]: 'common/Steam.svg',
    游戏平台: 'common/Game.svg',
    FCM: 'common/FCM.svg',
    YouTube: 'common/YouTube.svg',
    Google: 'common/Google.svg',
    DuckDuckGo: 'common/DuckDuckGo.svg',
    'Duck.ai': 'common/DuckDuckGo.svg',
    GitHub: 'common/GitHub.svg',
    TikTok: 'common/TikTok.svg',
    Twitter: 'common/Twitter.svg',
    Reddit: 'common/Reddit.svg',
    Meta: 'common/Meta.svg',
    Line: 'common/Line.svg',
    Netflix: 'common/Netflix.svg',
    Emby: 'common/Emby.svg',
    PikPak: 'common/PikPak.svg',
    Crypto: 'common/Crypto.svg',
    PayPal: 'common/PayPal.svg',
    Patreon: 'common/Patreon.svg',
    EHentai: 'common/EHentai.svg',
    全球直连: 'common/Direct.svg',
    漏网之鱼: 'common/Global.svg',
    'AI 服务': 'common/AI.svg',
    'AI 核心服务': 'common/AI.svg',
});

const REGION_DISPLAY_NAME_OVERRIDES = {
    澳大利亚: '澳洲节点',
    俄罗斯: '俄国节点',
};

function regionGroupName(region) {
    return REGION_DISPLAY_NAME_OVERRIDES[region] || `${region}节点`;
}

const MISUB_REGION_KEYWORD_TABLE = {
    "香港": ["HK","HKG","HKT","香港","Hong Kong","HongKong","九龙","新界","荃湾","沙田","将军澳","元朗","屯门","旺角","尖沙咀","观塘","葵涌","铜锣湾","中环"],
    "台湾": ["TW","TPE","台湾","台北","Taiwan","Taipei","新北","桃园","台中","台南","新竹","基隆","嘉义","彰化","花莲","台东","宜兰","苗栗","屏东","澎湖"],
    "新加坡": ["SG","SIN","新加坡","Singapore","樟宜","裕廊","兀兰","Changi","Jurong"],
    "日本": ["JP","JPN","NRT","HND","KIX","FUK","东京","大阪","日本","Japan","Tokyo","Osaka","Fukuoka","Yokohama","名古屋","横滨","札幌","仙台","神户","冲绳","那霸","埼玉","千叶","广岛","长崎","静冈","冈山","熊本","鹿儿岛","新潟","Nagoya","Sapporo","Sendai","Kobe","Okinawa","Naha"],
    "美国": ["US","USA","LAX","SFO","SEA","JFK","NYC","ORD","DFW","IAD","美国","United States","America","Los Angeles","New York","San Francisco","Seattle","Chicago","洛杉矶","纽约","旧金山","西雅图","芝加哥","达拉斯","丹佛","亚特兰大","凤凰城","波特兰","费城","圣地亚哥","檀香山","夏威夷","圣迭戈","奥斯汀","纳什维尔","夏洛特","明尼阿波利斯","底特律","克利夫兰","匹兹堡","辛辛那提","盐湖城","新泽西","纽瓦克","Houston","Miami","Boston","Washington","Las Vegas","San Jose","Dallas","Denver","Atlanta","Phoenix","Portland","Philadelphia","San Diego","Honolulu","Hawaii","Austin","Nashville","Charlotte","Minneapolis","Detroit","Cleveland","Pittsburgh","Cincinnati","Salt Lake City","New Jersey","Newark"],
    "朝鲜": ["KP","PRK","朝鲜","北朝鲜","平壤","North Korea","DPRK","Pyongyang"],
    "韩国": ["KR","KOR","ICN","韩国","首尔","Korea","Seoul","釜山","仁川","大邱","光州","大田","蔚山","济州","水原","春川","Busan","Incheon","Daegu","Daejeon","Ulsan","Jeju"],
    "英国": ["UK","GB","LHR","LGW","LON","英国","Britain","Great Britain","England","英格兰","Scotland","苏格兰","Wales","威尔士","Northern Ireland","北爱尔兰","London","Manchester","伦敦","曼彻斯特","伯明翰","爱丁堡","格拉斯哥","利物浦","布里斯托","利兹","纽卡斯尔","谢菲尔德","诺丁汉","考文垂","贝尔法斯特","卡迪夫","Birmingham","Edinburgh","Glasgow","Liverpool","Bristol","Leeds","Newcastle","Sheffield","Nottingham","Coventry","Belfast","Cardiff"],
    "德国": ["DE","DEU","FRA","MUC","德国","Germany","Frankfurt","Berlin","Munich","法兰克福","柏林","慕尼黑","汉堡","杜塞尔多夫","科隆","斯图加特","莱比锡","德累斯顿","纽伦堡","汉诺威","不来梅","Hamburg","Dusseldorf","Cologne","Stuttgart","Leipzig","Dresden","Nuremberg","Hanover"],
    "法国": ["FR","CDG","ORY","法国","法兰西","France","Paris","Lyon","Marseille","巴黎","里昂","马赛","图卢兹","波尔多","里尔","南特","斯特拉斯堡","蒙彼利埃","尼斯","Toulouse","Bordeaux","Lille","Nantes","Strasbourg","Montpellier"],
    "加拿大": ["CA","CAN","YVR","YYZ","加拿大","Canada","Toronto","Vancouver","Montreal","多伦多","温哥华","蒙特利尔","卡尔加里","渥太华","埃德蒙顿","温尼伯","魁北克","哈利法克斯","Calgary","Ottawa","Edmonton","Winnipeg","Quebec","Halifax"],
    "澳大利亚": ["AU","AUS","SYD","MEL","BNE","PER","澳大利亚","Australia","Sydney","Melbourne","Brisbane","Perth","悉尼","墨尔本","布里斯班","珀斯","阿德莱德","堪培拉","黄金海岸","霍巴特","达尔文","卧龙岗","Adelaide","Canberra","Gold Coast","Hobart","Darwin","Wollongong"],
    "荷兰": ["NL","NLD","AMS","荷兰","Netherlands","Amsterdam","Rotterdam","阿姆斯特丹","鹿特丹","海牙","埃因霍温","乌得勒支","The Hague","Eindhoven","Utrecht"],
    "俄罗斯": ["RU","RUS","SVO","DME","俄罗斯","Russia","Moscow","Saint Petersburg","莫斯科","圣彼得堡","新西伯利亚","叶卡捷琳堡","喀山","海参崴","符拉迪沃斯托克","哈巴罗夫斯克","Novosibirsk","Yekaterinburg","Kazan","Vladivostok","Khabarovsk"],
    "印度": ["IN","IND","BOM","DEL","BLR","印度","India","Mumbai","Delhi","Bangalore","孟买","德里","班加罗尔","新德里","金奈","海得拉巴","加尔各答","浦那","艾哈迈达巴德","斋浦尔","勒克瑙","New Delhi","Bengaluru","Chennai","Hyderabad","Kolkata","Pune","Ahmedabad","Jaipur"],
    "土耳其": ["TR","TUR","IST","土耳其","Turkey","Istanbul","Ankara","伊斯坦布尔","安卡拉","伊兹密尔","安塔利亚","布尔萨","阿达纳","Izmir","Antalya","Bursa","Adana"],
    "孟加拉": ["BD","BGD","DAC","孟加拉","孟加拉国","Bangladesh","Dhaka","达卡","吉大港","库尔纳","Chittagong"],
    "巴基斯坦": ["PK","PAK","ISB","LHE","巴基斯坦","Pakistan","Islamabad","Lahore","伊斯兰堡","拉合尔","卡拉奇","拉瓦尔品第","费萨拉巴德","Karachi","Rawalpindi"],
    "马来西亚": ["MY","MYS","KUL","马来西亚","Malaysia","Kuala Lumpur","吉隆坡","槟城","新山","怡保","马六甲","古晋","亚庇","关丹","芙蓉","哥打基纳巴卢","Penang","Johor","Ipoh","Malacca","Kuching","Kota Kinabalu"],
    "泰国": ["TH","THA","BKK","泰国","Thailand","Bangkok","Pattaya","曼谷","芭提雅","清迈","普吉","清莱","合艾","苏梅","甲米","罗勇","Chiang Mai","Phuket","Krabi"],
    "越南": ["VN","VNM","SGN","HAN","越南","Vietnam","Ho Chi Minh City","Hanoi","胡志明市","河内","岘港","芽庄","海防","芹苴","顺化","大叻","富国","Da Nang","Nha Trang","Hai Phong","Hue","Da Lat","Phu Quoc"],
    "菲律宾": ["PH","PHL","MNL","CEB","菲律宾","Philippines","Manila","Cebu","马尼拉","宿务","达沃","奎松","克拉克","碧瑶","伊洛伊洛","Davao","Quezon","Clark","Baguio","Iloilo"],
    "印尼": ["ID","IDN","CGK","印尼","印度尼西亚","Indonesia","Jakarta","Surabaya","Bandung","雅加达","泗水","万隆","巴厘","登巴萨","棉兰","三宝垄","望加锡","日惹","Bali","Denpasar","Medan","Semarang","Makassar","Yogyakarta"],
    "文莱": ["BN","BRN","BWN","文莱","Brunei","Bandar Seri Begawan","斯里巴加湾市","斯里巴加湾"],
    "柬埔寨": ["KH","KHM","PNH","柬埔寨","Cambodia","Phnom Penh","金边","西港","西哈努克","暹粒","Sihanoukville","Siem Reap"],
    "老挝": ["LA","LAO","VTE","老挝","Laos","Vientiane","万象","琅勃拉邦","Luang Prabang"],
    "缅甸": ["MM","MMR","RGN","缅甸","Myanmar","Burma","Yangon","Rangoon","仰光","曼德勒","内比都","Mandalay","Naypyidaw"],
    "瑞士": ["CH","CHE","ZRH","GVA","瑞士","Switzerland","Zurich","Geneva","苏黎世","日内瓦","巴塞尔","伯尔尼","卢加诺","洛桑","Basel","Lugano","Lausanne"],
    "意大利": ["IT","ITA","FCO","MXP","意大利","Italy","Rome","Milan","Naples","罗马","米兰","那不勒斯","都灵","威尼斯","佛罗伦萨","博洛尼亚","巴勒莫","热那亚","维罗纳","Turin","Venice","Florence","Bologna","Palermo","Genoa","Verona"],
    "西班牙": ["ES","ESP","MAD","BCN","西班牙","Spain","Madrid","Barcelona","马德里","巴塞罗那","瓦伦西亚","塞维利亚","毕尔巴鄂","马拉加","萨拉戈萨","Valencia","Seville","Bilbao","Malaga","Zaragoza"],
    "巴西": ["BR","BRA","GRU","GIG","巴西","Brazil","São Paulo","Rio de Janeiro","圣保罗","里约","里约热内卢","巴西利亚","阿雷格里港","库里蒂巴","贝洛奥里藏特","累西腓","Sao Paulo","Brasilia","Porto Alegre","Curitiba","Belo Horizonte","Recife"],
    "阿根廷": ["AR","ARG","EZE","阿根廷","Argentina","Buenos Aires","布宜诺斯艾利斯","罗萨里奥","Rosario"],
    "墨西哥": ["MX","MEX","墨西哥","Mexico","Mexico City","墨西哥城","瓜达拉哈拉","蒙特雷","坎昆","蒂华纳","Guadalajara","Monterrey","Cancun","Tijuana"],
    "哥伦比亚": ["CO","COL","BOG","哥伦比亚","Colombia","Bogota","Bogotá","波哥大","麦德林","卡利","Medellin"],
    "秘鲁": ["PE","PER","LIM","秘鲁","Peru","Lima","利马"],
    "南非": ["ZA","ZAF","JNB","CPT","南非","South Africa","Johannesburg","Cape Town","约翰内斯堡","开普敦","德班","比勒陀利亚","伊丽莎白港","Durban","Pretoria","Port Elizabeth"],
    "埃及": ["EG","EGY","CAI","埃及","Egypt","Cairo","开罗","亚历山大","阿斯旺","卢克索","Alexandria","Aswan","Luxor"],
    "以色列": ["IL","ISR","TLV","以色列","Israel","Tel Aviv","Jerusalem","特拉维夫","耶路撒冷","海法","阿什杜德","Haifa","Ashdod"],
    "阿联酋": ["AE","ARE","DXB","AUH","阿联酋","UAE","Dubai","Abu Dhabi","Sharjah","迪拜","阿布扎比","沙迦","阿治曼","富查伊拉","Ajman","Fujairah"],
    "阿曼": ["OM","OMN","MCT","阿曼","Oman","Muscat","马斯喀特","塞拉莱","Salalah"],
    "沙特": ["SA","SAU","RUH","JED","沙特","Saudi Arabia","Riyadh","Jeddah","利雅得","吉达","达曼","麦地那","麦加","Dammam","Medina","Mecca"],
    "波兰": ["PL","POL","WAW","波兰","Poland","Warsaw","Krakow","华沙","克拉科夫","格但斯克","弗罗茨瓦夫","波兹南","Gdansk","Wroclaw","Poznan"],
    "捷克": ["CZ","CZE","PRG","捷克","Czech Republic","Prague","布拉格","布尔诺","Brno"],
    "匈牙利": ["HU","HUN","BUD","匈牙利","Hungary","Budapest","布达佩斯"],
    "罗马尼亚": ["RO","ROU","OTP","罗马尼亚","Romania","Bucharest","布加勒斯特","克卢日","蒂米什瓦拉","Cluj","Timisoara"],
    "保加利亚": ["BG","BGR","SOF","保加利亚","Bulgaria","Sofia","索非亚","瓦尔纳","普罗夫迪夫","Varna","Plovdiv"],
    "希腊": ["GR","GRC","ATH","希腊","Greece","Athens","Thessaloniki","雅典","塞萨洛尼基"],
    "葡萄牙": ["PT","PRT","LIS","葡萄牙","Portugal","Lisbon","Porto","里斯本","波尔图","法鲁"],
    "瑞典": ["SE","SWE","ARN","瑞典","Sweden","Stockholm","Gothenburg","斯德哥尔摩","哥德堡","马尔默","Malmo"],
    "挪威": ["NO","NOR","OSL","挪威","Norway","Oslo","Bergen","奥斯陆","卑尔根","斯塔万格","特隆赫姆","Stavanger","Trondheim"],
    "丹麦": ["DK","DNK","CPH","丹麦","Denmark","Copenhagen","Aarhus","哥本哈根","奥胡斯","欧登塞","Odense"],
    "芬兰": ["FI","FIN","HEL","芬兰","Finland","Helsinki","赫尔辛基","坦佩雷","图尔库","Tampere","Turku"],
    "奥地利": ["AT","AUT","VIE","奥地利","Austria","Vienna","Salzburg","维也纳","萨尔茨堡","格拉茨","林茨","Graz","Linz"],
    "爱尔兰": ["IE","IRL","DUB","爱尔兰","Ireland","Dublin","都柏林","科克","高威","Cork","Galway"],
    "冰岛": ["IS","ISL","KEF","冰岛","Iceland","Reykjavik","雷克雅未克"],
    "卢森堡": ["LU","LUX","卢森堡","Luxembourg","Luxembourg City","卢森堡市"],
    "马耳他": ["MT","MLT","MLA","马耳他","Malta","Valletta","瓦莱塔"],
    "斯洛伐克": ["SK","SVK","BTS","斯洛伐克","Slovakia","Bratislava","布拉迪斯拉发"],
    "斯洛文尼亚": ["SI","SVN","LJU","斯洛文尼亚","Slovenia","Ljubljana","卢布尔雅那"],
    "克罗地亚": ["HR","HRV","ZAG","克罗地亚","Croatia","Zagreb","萨格勒布","斯普利特"],
    "拉脱维亚": ["LV","LVA","RIX","拉脱维亚","Latvia","Riga","里加"],
    "立陶宛": ["LT","LTU","VNO","立陶宛","Lithuania","Vilnius","维尔纽斯","考纳斯","Kaunas"],
    "爱沙尼亚": ["EE","EST","TLL","爱沙尼亚","Estonia","Tallinn","塔林"],
    "塞浦路斯": ["CY","CYP","LCA","塞浦路斯","Cyprus","Nicosia","尼科西亚"],
    "列支敦士登": ["LI","LIE","列支敦士登","Liechtenstein","Vaduz","瓦杜兹"],
    "阿尔巴尼亚": ["AL","ALB","TIA","阿尔巴尼亚","Albania","Tirana","地拉那"],
    "安道尔": ["AD","AND","安道尔","Andorra","Andorra la Vella","安道尔城"],
    "白俄罗斯": ["BY","BLR","MSQ","白俄罗斯","Belarus","Minsk","明斯克"],
    "波黑": ["BA","BIH","SJJ","波黑","波斯尼亚","Bosnia","Bosnia and Herzegovina","Sarajevo","萨拉热窝"],
    "摩尔多瓦": ["MD","MDA","KIV","摩尔多瓦","Moldova","Chisinau","Chișinău","基希讷乌"],
    "摩纳哥": ["MC","MCO","摩纳哥","Monaco","Monte Carlo","蒙特卡洛"],
    "黑山": ["ME","MNE","TGD","黑山","Montenegro","Podgorica","波德戈里察"],
    "北马其顿": ["MK","MKD","SKP","北马其顿","North Macedonia","Macedonia","Skopje","斯科普里"],
    "塞尔维亚": ["RS","SRB","BEG","塞尔维亚","Serbia","Belgrade","贝尔格莱德","诺维萨德","Novi Sad"],
    "乌克兰": ["UA","UKR","KBP","乌克兰","Ukraine","Kyiv","Kiev","基辅","哈尔科夫","敖德萨","利沃夫","第聂伯罗","Kharkiv","Odessa","Lviv","Dnipro"],
    "科索沃": ["XK","XKS","PRN","科索沃","Kosovo","Pristina","普里什蒂纳"],
    "圣马力诺": ["SM","SMR","圣马力诺","San Marino"],
    "梵蒂冈": ["VA","VAT","梵蒂冈","Vatican","Vatican City","梵蒂冈城"],
    "格鲁吉亚": ["GE","GEO","TBS","格鲁吉亚","Georgia","Tbilisi","第比利斯"],
    "亚美尼亚": ["AM","ARM","EVN","亚美尼亚","Armenia","Yerevan","埃里温"],
    "阿塞拜疆": ["AZ","AZE","GYD","阿塞拜疆","Azerbaijan","Baku","巴库"],
    "比利时": ["BE","BEL","BRU","比利时","Belgium","Brussels","安特卫普","布鲁塞尔","Antwerp","根特","列日","Ghent","Liege"],
    "南乔治亚和南桑威奇群岛": ["南乔治亚和南桑威奇群岛","South Georgia & South Sandwich Islands","格里特维肯","Grytviken"],
    "赫德岛和麦克唐纳群岛": ["赫德岛和麦克唐纳群岛","Heard & McDonald Islands"],
    "圣皮埃尔和密克隆群岛": ["圣皮埃尔和密克隆群岛","St. Pierre & Miquelon","圣皮埃尔","Saint-Pierre"],
    "圣文森特和格林纳丁斯": ["圣文森特和格林纳丁斯","St. Vincent & Grenadines"],
    "科科斯（基林）群岛": ["科科斯（基林）群岛","Cocos (Keeling) Islands","西岛","West Island"],
    "特克斯和凯科斯群岛": ["特克斯和凯科斯群岛","Turks & Caicos Islands"],
    "美国本土外小岛屿": ["美国本土外小岛屿","U.S. Outlying Islands"],
    "圣多美和普林西比": ["圣多美和普林西比","São Tomé & Príncipe","圣多美","Sao Tome"],
    "斯瓦尔巴和扬马延": ["斯瓦尔巴和扬马延","Svalbard & Jan Mayen","朗伊尔城","Longyearbyen"],
    "特立尼达和多巴哥": ["特立尼达和多巴哥","Trinidad & Tobago","西班牙港","Port of Spain"],
    "安提瓜和巴布达": ["安提瓜和巴布达","Antigua & Barbuda"],
    "巴布亚新几内亚": ["巴布亚新几内亚","Papua New Guinea","莫尔兹比港","Port Moresby"],
    "北马里亚纳群岛": ["北马里亚纳群岛","Northern Mariana Islands","塞班","Saipan"],
    "法属波利尼西亚": ["法属波利尼西亚","French Polynesia","帕皮提","Papeete"],
    "美属维尔京群岛": ["美属维尔京群岛","U.S. Virgin Islands","夏洛特阿马利亚","Charlotte Amalie"],
    "圣基茨和尼维斯": ["圣基茨和尼维斯","St. Kitts & Nevis","巴斯特尔","Basseterre"],
    "瓦利斯和富图纳": ["瓦利斯和富图纳","Wallis & Futuna","马塔乌图","Mata-Utu"],
    "英属维尔京群岛": ["英属维尔京群岛","British Virgin Islands","罗德城","Road Town"],
    "英属印度洋领地": ["英属印度洋领地","British Indian Ocean Territory","迪戈加西亚","Diego Garcia"],
    "法属南部领地": ["法属南部领地","French Southern Territories","法兰西港","Port-aux-Francais"],
    "荷属加勒比区": ["荷属加勒比区","Caribbean Netherlands","克拉伦代克","Kralendijk"],
    "吉尔吉斯斯坦": ["吉尔吉斯斯坦","Kyrgyzstan","比什凯克","Bishkek"],
    "密克罗尼西亚": ["密克罗尼西亚","Micronesia","帕利基尔","Palikir"],
    "皮特凯恩群岛": ["皮特凯恩群岛","Pitcairn Islands","亚当斯敦","Adamstown"],
    "乌兹别克斯坦": ["乌兹别克斯坦","Uzbekistan","塔什干","撒马尔罕","Tashkent","Samarkand"],
    "新喀里多尼亚": ["新喀里多尼亚","New Caledonia","努美阿","Noumea"],
    "阿尔及利亚": ["阿尔及利亚","Algeria","阿尔及尔","奥兰","Algiers"],
    "埃塞俄比亚": ["埃塞俄比亚","Ethiopia","亚的斯亚贝巴","Addis Ababa"],
    "布基纳法索": ["布基纳法索","Burkina Faso","瓦加杜古","Ouagadougou"],
    "赤道几内亚": ["赤道几内亚","Equatorial Guinea","马拉博","Malabo"],
    "厄立特里亚": ["厄立特里亚","Eritrea","阿斯马拉","Asmara"],
    "法属圭亚那": ["法属圭亚那","French Guiana","卡宴","Cayenne"],
    "法属圣马丁": ["法属圣马丁","St. Martin","马里戈特","Marigot"],
    "福克兰群岛": ["福克兰群岛","Falkland Islands"],
    "刚果（布）": ["刚果（布）","Congo-Brazzaville","刚果布","Brazzaville","布拉柴维尔"],
    "刚果（金）": ["刚果（金）","DR Congo","刚果金","Congo-Kinshasa","Kinshasa","金沙萨"],
    "哥斯达黎加": ["哥斯达黎加","Costa Rica"],
    "哈萨克斯坦": ["哈萨克斯坦","Kazakhstan","阿拉木图","阿斯塔纳","努尔苏丹","奇姆肯特","Almaty","Astana","Nur-Sultan","Shymkent"],
    "荷属圣马丁": ["荷属圣马丁","Sint Maarten","菲利普斯堡","Philipsburg"],
    "几内亚比绍": ["几内亚比绍","Guinea-Bissau","比绍","Bissau"],
    "马达加斯加": ["马达加斯加","Madagascar","塔那那利佛","Antananarivo"],
    "马绍尔群岛": ["马绍尔群岛","Marshall Islands","马朱罗","Majuro"],
    "毛里塔尼亚": ["毛里塔尼亚","Mauritania","努瓦克肖特","Nouakchott"],
    "美属萨摩亚": ["美属萨摩亚","American Samoa","帕果帕果","Pago Pago"],
    "蒙特塞拉特": ["蒙特塞拉特","Montserrat"],
    "圣巴泰勒米": ["圣巴泰勒米","St. Barthélemy","古斯塔维亚","Gustavia"],
    "所罗门群岛": ["所罗门群岛","Solomon Islands","霍尼亚拉","Honiara"],
    "塔吉克斯坦": ["塔吉克斯坦","Tajikistan","杜尚别","Dushanbe"],
    "土库曼斯坦": ["土库曼斯坦","Turkmenistan","阿什哈巴德","Ashgabat"],
    "中非共和国": ["中非共和国","Central African Republic","班吉","Bangui"],
    "奥兰群岛": ["奥兰群岛","Åland Islands","玛丽港","Mariehamn"],
    "巴巴多斯": ["巴巴多斯","Barbados","布里奇顿","Bridgetown"],
    "巴勒斯坦": ["巴勒斯坦","Palestine","巴勒斯坦领土","加沙","拉姆安拉","Gaza","Ramallah"],
    "波多黎各": ["波多黎各","Puerto Rico","圣胡安","San Juan"],
    "玻利维亚": ["玻利维亚","Bolivia","拉巴斯","圣克鲁斯","La Paz","Santa Cruz"],
    "博茨瓦纳": ["博茨瓦纳","Botswana","哈博罗内","Gaborone"],
    "多米尼加": ["多米尼加","Dominican Republic","Dominican","多米尼加共和国","圣多明各","Santo Domingo"],
    "多米尼克": ["多米尼克","Dominica","罗索","Roseau"],
    "厄瓜多尔": ["厄瓜多尔","Ecuador","基多","瓜亚基尔","Quito","Guayaquil"],
    "法罗群岛": ["法罗群岛","Faroe Islands","托尔斯港","Torshavn"],
    "格林纳达": ["格林纳达","Grenada","圣乔治"],
    "瓜德罗普": ["瓜德罗普","Guadeloupe","Basse-Terre"],
    "洪都拉斯": ["洪都拉斯","Honduras","特古西加尔巴","圣佩德罗苏拉","Tegucigalpa","San Pedro Sula"],
    "基里巴斯": ["基里巴斯","Kiribati","塔拉瓦","Tarawa"],
    "津巴布韦": ["津巴布韦","Zimbabwe","哈拉雷","Harare"],
    "开曼群岛": ["开曼群岛","Cayman Islands"],
    "科特迪瓦": ["科特迪瓦","Cote d'Ivoire","Ivory Coast","阿比让","Abidjan"],
    "库克群岛": ["库克群岛","Cook Islands","阿瓦鲁阿","Avarua"],
    "利比里亚": ["利比里亚","Liberia","蒙罗维亚","Monrovia"],
    "马尔代夫": ["马尔代夫","Maldives"],
    "马提尼克": ["马提尼克","Martinique"],
    "毛里求斯": ["毛里求斯","Mauritius","路易港","Port Louis"],
    "莫桑比克": ["莫桑比克","Mozambique","马普托","Maputo"],
    "纳米比亚": ["纳米比亚","Namibia","温得和克","Windhoek"],
    "尼加拉瓜": ["尼加拉瓜","Nicaragua","马那瓜","Managua"],
    "尼日利亚": ["尼日利亚","Nigeria","拉各斯","阿布贾","Lagos","Abuja"],
    "诺福克岛": ["诺福克岛","Norfolk Island"],
    "萨尔瓦多": ["萨尔瓦多","El Salvador","圣萨尔瓦多","San Salvador"],
    "塞拉利昂": ["塞拉利昂","Sierra Leone","弗里敦","Freetown"],
    "塞内加尔": ["塞内加尔","Senegal","达喀尔","Dakar"],
    "圣赫勒拿": ["圣赫勒拿","St. Helena"],
    "圣卢西亚": ["圣卢西亚","St. Lucia","卡斯特里","Castries"],
    "斯里兰卡": ["斯里兰卡","Sri Lanka","科伦坡","康提","Colombo","Kandy"],
    "斯威士兰": ["斯威士兰","Eswatini","姆巴巴内","Mbabane"],
    "坦桑尼亚": ["坦桑尼亚","Tanzania","达累斯萨拉姆","多多马","桑给巴尔","Dar es Salaam","Dodoma","Zanzibar"],
    "瓦努阿图": ["瓦努阿图","Vanuatu","维拉港","Port Vila"],
    "危地马拉": ["危地马拉","Guatemala","危地马拉城","Guatemala City"],
    "委内瑞拉": ["委内瑞拉","Venezuela","加拉加斯","Caracas"],
    "西撒哈拉": ["西撒哈拉","Western Sahara","阿尤恩","Laayoune"],
    "直布罗陀": ["直布罗陀","Gibraltar"],
    "阿富汗": ["阿富汗","Afghanistan","喀布尔","Kabul"],
    "阿鲁巴": ["阿鲁巴","Aruba","奥拉涅斯塔德","Oranjestad"],
    "安哥拉": ["安哥拉","Angola","罗安达","Luanda"],
    "安圭拉": ["安圭拉","Anguilla"],
    "巴哈马": ["巴哈马","Bahamas","拿骚","Nassau"],
    "巴拉圭": ["巴拉圭","Paraguay","亚松森","Asuncion"],
    "巴拿马": ["巴拿马","Panama","巴拿马城","Panama City"],
    "百慕大": ["百慕大","Bermuda"],
    "伯利兹": ["伯利兹","Belize","贝尔莫潘","Belmopan"],
    "布隆迪": ["布隆迪","Burundi","布琼布拉","Bujumbura"],
    "布韦岛": ["布韦岛","Bouvet Island"],
    "东帝汶": ["东帝汶","Timor-Leste"],
    "佛得角": ["佛得角","Cape Verde","普拉亚","Praia"],
    "冈比亚": ["冈比亚","Gambia","班珠尔","Banjul"],
    "格陵兰": ["格陵兰","Greenland","努克","Nuuk"],
    "根西岛": ["根西岛","Guernsey","圣彼得港","St Peter Port"],
    "圭亚那": ["圭亚那","Guyana"],
    "吉布提": ["吉布提","Djibouti","吉布提市","Djibouti City"],
    "几内亚": ["几内亚","Guinea","科纳克里","Conakry"],
    "喀麦隆": ["喀麦隆","Cameroon","雅温得","杜阿拉","Yaounde","Douala"],
    "卡塔尔": ["卡塔尔","Qatar","多哈","Doha"],
    "科摩罗": ["科摩罗","Comoros","莫罗尼","Moroni"],
    "科威特": ["科威特","Kuwait","科威特城","Kuwait City"],
    "肯尼亚": ["肯尼亚","Kenya","内罗毕","蒙巴萨","Nairobi","Mombasa"],
    "库拉索": ["库拉索","Curaçao","威廉斯塔德","Willemstad"],
    "莱索托": ["莱索托","Lesotho","马塞卢","Maseru"],
    "黎巴嫩": ["黎巴嫩","Lebanon","贝鲁特","Beirut"],
    "利比亚": ["利比亚","Libya","的黎波里","班加西","Tripoli","Benghazi"],
    "留尼汪": ["留尼汪","Réunion","圣但尼","Saint-Denis"],
    "卢旺达": ["卢旺达","Rwanda","基加利","Kigali"],
    "马恩岛": ["马恩岛","Isle of Man","道格拉斯","Douglas"],
    "马拉维": ["马拉维","Malawi","利隆圭","Lilongwe"],
    "马约特": ["马约特","Mayotte","马穆楚","Mamoudzou"],
    "摩洛哥": ["摩洛哥","Morocco","卡萨布兰卡","拉巴特","马拉喀什","丹吉尔","Casablanca","Rabat","Marrakech","Tangier"],
    "南极洲": ["南极洲","Antarctica"],
    "南苏丹": ["南苏丹","South Sudan","朱巴","Juba"],
    "尼泊尔": ["尼泊尔","Nepal","加德满都","博卡拉","Kathmandu","Pokhara"],
    "尼日尔": ["尼日尔","Niger","尼亚美","Niamey"],
    "萨摩亚": ["萨摩亚","Samoa","阿皮亚","Apia"],
    "塞舌尔": ["塞舌尔","Seychelles"],
    "圣诞岛": ["圣诞岛","Christmas Island","飞鱼湾","Flying Fish Cove"],
    "苏里南": ["苏里南","Suriname","帕拉马里博","Paramaribo"],
    "索马里": ["索马里","Somalia","摩加迪沙","Mogadishu"],
    "突尼斯": ["突尼斯","Tunisia","突尼斯城","突尼斯市","Tunis"],
    "图瓦卢": ["图瓦卢","Tuvalu","富纳富提","Funafuti"],
    "托克劳": ["托克劳","Tokelau","阿塔富","Atafu"],
    "乌干达": ["乌干达","Uganda","坎帕拉","Kampala"],
    "乌拉圭": ["乌拉圭","Uruguay","蒙得维的亚","Montevideo"],
    "新西兰": ["新西兰","New Zealand","奥克兰","惠灵顿","基督城","皇后镇","但尼丁","Auckland","Wellington","Christchurch","Queenstown","Dunedin"],
    "叙利亚": ["叙利亚","Syria","大马士革","阿勒颇","Damascus","Aleppo"],
    "牙买加": ["牙买加","Jamaica","金斯敦","Kingston"],
    "伊拉克": ["伊拉克","Iraq","巴格达","埃尔比勒","巴士拉","Baghdad","Erbil","Basra"],
    "赞比亚": ["赞比亚","Zambia","卢萨卡","Lusaka"],
    "泽西岛": ["泽西岛","圣赫利尔","St Helier"],
    "澳门": ["澳门","Macao","Macau","澳門","中国澳门特别行政区","氹仔","路环","新口岸","路氹"],
    "巴林": ["巴林","Bahrain","麦纳麦","Manama"],
    "贝宁": ["贝宁","Benin","波多诺伏","科托努","Porto-Novo","Cotonou"],
    "不丹": ["不丹","Bhutan"],
    "多哥": ["多哥","Togo","洛美","Lome"],
    "斐济": ["斐济","Fiji","苏瓦","楠迪","Suva","Nadi"],
    "古巴": ["古巴","Cuba","哈瓦那","Havana"],
    "关岛": ["关岛","Guam","阿加尼亚","Hagatna"],
    "海地": ["海地","Haiti","太子港","Port-au-Prince"],
    "加纳": ["加纳","Ghana","阿克拉","Accra"],
    "加蓬": ["加蓬","Gabon","利伯维尔","Libreville"],
    "马里": ["马里","Mali","巴马科","Bamako"],
    "蒙古": ["蒙古","Mongolia","乌兰巴托","Ulaanbaatar"],
    "瑙鲁": ["瑙鲁","Nauru","亚伦","Yaren"],
    "纽埃": ["纽埃","Niue","阿洛菲","Alofi"],
    "帕劳": ["帕劳","Palau","科罗尔","Koror","Ngerulmud"],
    "苏丹": ["苏丹","Sudan","喀土穆","Khartoum"],
    "汤加": ["汤加","Tonga","努库阿洛法","Nukualofa"],
    "也门": ["也门","Yemen","萨那","亚丁","Sanaa","Aden"],
    "伊朗": ["伊朗","Iran","德黑兰","设拉子","伊斯法罕","Tehran","Shiraz","Isfahan"],
    "约旦": ["约旦","Jordan","安曼","亚喀巴","Amman","Aqaba"],
    "乍得": ["乍得","Chad","恩贾梅纳","N'Djamena"],
    "智利": ["智利","Chile","瓦尔帕莱索","Santiago","Valparaiso"],
    "中国": ["中国","China","PRC","北京","上海","广州","深圳","成都","杭州","重庆","武汉","西安","南京","天津","苏州","长沙","郑州","青岛","厦门","福州","昆明","大连","沈阳","哈尔滨","济南","合肥","南昌","贵阳","南宁","海口","兰州","乌鲁木齐","拉萨","呼和浩特","银川","西宁","太原","石家庄","长春","Beijing","Shanghai","Guangzhou","Shenzhen","Chengdu","Hangzhou","Chongqing","Wuhan","Xian","Nanjing","Tianjin","Suzhou","Changsha","Zhengzhou","Qingdao","Xiamen","Fuzhou","Kunming","Dalian","Shenyang","Harbin","Jinan","Hefei","Nanchang","Guiyang","Nanning","Haikou","Lanzhou","Urumqi","Lhasa","Hohhot","Yinchuan","Xining","Taiyuan","Shijiazhuang","Changchun"],
};

const REGION_FLAG_ICONS = {
    "香港": "flag/Hong_Kong.svg",
    "澳门": "flag/Macau.svg",
    "台湾": "flag/China_Taiwan.svg",
    "中国": "flag/China.svg",
    "日本": "flag/Japan.svg",
    "韩国": "flag/South_Korea.svg",
    "朝鲜": "flag/North_Korea.svg",
    "蒙古": "flag/Mongolia.svg",
    "新加坡": "flag/Singapore.svg",
    "印尼": "flag/Indonesia.svg",
    "柬埔寨": "flag/Cambodia.svg",
    "马来西亚": "flag/Malaysia.svg",
    "越南": "flag/Vietnam.svg",
    "菲律宾": "flag/Philippines.svg",
    "泰国": "flag/Thailand.svg",
    "文莱": "flag/Brunei_Darussalam.svg",
    "老挝": "flag/Laos.svg",
    "缅甸": "flag/Myanmar.svg",
    "东帝汶": "flag/Timor_Leste.svg",
    "印度": "flag/India.svg",
    "孟加拉": "flag/Bangladesh.svg",
    "巴基斯坦": "flag/Pakistan.svg",
    "斯里兰卡": "flag/Sri_Lanka.svg",
    "尼泊尔": "flag/Nepal.svg",
    "马尔代夫": "flag/Maldives.svg",
    "不丹": "flag/Bhutan.svg",
    "阿富汗": "flag/Afghanistan.svg",
    "哈萨克斯坦": "flag/Kazakhstan.svg",
    "吉尔吉斯斯坦": "flag/Kyrgyzstan.svg",
    "塔吉克斯坦": "flag/Tajikistan.svg",
    "土库曼斯坦": "flag/Turkmenistan.svg",
    "乌兹别克斯坦": "flag/Uzbekistan.svg",
    "土耳其": "flag/Turkey.svg",
    "以色列": "flag/Israel.svg",
    "阿联酋": "flag/United_Arab_Emirates.svg",
    "阿曼": "flag/Oman.svg",
    "沙特": "flag/Saudi_Arabia.svg",
    "卡塔尔": "flag/Qatar.svg",
    "科威特": "flag/Kuwait.svg",
    "巴林": "flag/Bahrain.svg",
    "约旦": "flag/Jordan.svg",
    "黎巴嫩": "flag/Lebanon.svg",
    "叙利亚": "flag/Syria.svg",
    "伊拉克": "flag/Iraq.svg",
    "伊朗": "flag/Iran.svg",
    "也门": "flag/Yemen.svg",
    "巴勒斯坦": "flag/State_of_Palestine.svg",
    "英国": "flag/United_Kingdom.svg",
    "英格兰": "flag/England.svg",
    "苏格兰": "flag/Scotland.svg",
    "威尔士": "flag/Wales.svg",
    "北爱尔兰": "flag/Northern_Ireland.svg",
    "爱尔兰": "flag/Ireland.svg",
    "德国": "flag/Germany.svg",
    "法国": "flag/France.svg",
    "意大利": "flag/Italy.svg",
    "西班牙": "flag/Spain.svg",
    "葡萄牙": "flag/Portugal.svg",
    "荷兰": "flag/Netherlands.svg",
    "比利时": "flag/Belgium.svg",
    "卢森堡": "flag/Luxembourg.svg",
    "瑞士": "flag/Switzerland.svg",
    "奥地利": "flag/Austria.svg",
    "丹麦": "flag/Denmark.svg",
    "挪威": "flag/Norway.svg",
    "瑞典": "flag/Sweden.svg",
    "芬兰": "flag/Finland.svg",
    "冰岛": "flag/Iceland.svg",
    "波兰": "flag/Poland.svg",
    "捷克": "flag/Czechia.svg",
    "斯洛伐克": "flag/Slovakia.svg",
    "匈牙利": "flag/Hungary.svg",
    "罗马尼亚": "flag/Romania.svg",
    "保加利亚": "flag/Bulgaria.svg",
    "希腊": "flag/Greece.svg",
    "斯洛文尼亚": "flag/Slovenia.svg",
    "克罗地亚": "flag/Croatia.svg",
    "塞尔维亚": "flag/Serbia.svg",
    "波黑": "flag/Bosnia_and_Herzegovina.svg",
    "黑山": "flag/Montenegro.svg",
    "北马其顿": "flag/North_Macedonia.svg",
    "阿尔巴尼亚": "flag/Albania.svg",
    "科索沃": "flag/Kosovo.svg",
    "拉脱维亚": "flag/Latvia.svg",
    "立陶宛": "flag/Lithuania.svg",
    "爱沙尼亚": "flag/Estonia.svg",
    "白俄罗斯": "flag/Belarus.svg",
    "乌克兰": "flag/Ukraine.svg",
    "摩尔多瓦": "flag/Moldova.svg",
    "俄罗斯": "flag/Russia.svg",
    "俄国": "flag/Russia.svg",
    "格鲁吉亚": "flag/Georgia.svg",
    "亚美尼亚": "flag/Armenia.svg",
    "阿塞拜疆": "flag/Azerbaijan.svg",
    "塞浦路斯": "flag/Cyprus.svg",
    "马耳他": "flag/Malta.svg",
    "安道尔": "flag/Andorra.svg",
    "摩纳哥": "flag/Monaco.svg",
    "圣马力诺": "flag/San_Marino.svg",
    "梵蒂冈": "flag/Holy_See.svg",
    "列支敦士登": "flag/Liechtenstein.svg",
    "直布罗陀": "flag/Gibraltar.svg",
    "马恩岛": "flag/Isle_of_Man.svg",
    "根西岛": "flag/Guernsey.svg",
    "泽西岛": "flag/Jersey.svg",
    "法罗群岛": "flag/Faroe_Islands.svg",
    "奥兰群岛": "flag/Aland_Islands.svg",
    "斯瓦尔巴和扬马延": "flag/Svalbard_and_Jan_Mayen.svg",
    "格陵兰": "flag/Greenland.svg",
    "美国": "flag/United_States.svg",
    "加拿大": "flag/Canada.svg",
    "墨西哥": "flag/Mexico.svg",
    "危地马拉": "flag/Guatemala.svg",
    "伯利兹": "flag/Belize.svg",
    "洪都拉斯": "flag/Honduras.svg",
    "萨尔瓦多": "flag/El_Salvador.svg",
    "尼加拉瓜": "flag/Nicaragua.svg",
    "哥斯达黎加": "flag/Costa_Rica.svg",
    "巴拿马": "flag/Panama.svg",
    "巴哈马": "flag/Bahamas.svg",
    "古巴": "flag/Cuba.svg",
    "牙买加": "flag/Jamaica.svg",
    "海地": "flag/Haiti.svg",
    "多米尼加": "flag/Dominican_Republic.svg",
    "多米尼克": "flag/Dominica.svg",
    "巴巴多斯": "flag/Barbados.svg",
    "格林纳达": "flag/Grenada.svg",
    "圣卢西亚": "flag/Saint_Lucia.svg",
    "圣文森特和格林纳丁斯": "flag/Saint_Vincent_and_the_Grenadines.svg",
    "圣基茨和尼维斯": "flag/Saint_Kitts_and_Nevis.svg",
    "安提瓜和巴布达": "flag/Antigua_and_Barbuda.svg",
    "特立尼达和多巴哥": "flag/Trinidad_and_Tobago.svg",
    "波多黎各": "flag/Puerto_Rico.svg",
    "关岛": "flag/Guam.svg",
    "北马里亚纳群岛": "flag/Northern_Mariana_Islands.svg",
    "美属维尔京群岛": "flag/Virgin_Islands_U_S.svg",
    "英属维尔京群岛": "flag/Virgin_Islands_British.svg",
    "安圭拉": "flag/Anguilla.svg",
    "蒙特塞拉特": "flag/Montserrat.svg",
    "开曼群岛": "flag/Cayman_Islands.svg",
    "特克斯和凯科斯群岛": "flag/Turks_and_Caicos_Islands.svg",
    "百慕大": "flag/Bermuda.svg",
    "阿鲁巴": "flag/Aruba.svg",
    "库拉索": "flag/Cura_ao.svg",
    "荷属圣马丁": "flag/Sint_Maarten.svg",
    "法属圣马丁": "flag/Saint_Martin.svg",
    "圣巴泰勒米": "flag/Saint_Barth_lemy.svg",
    "瓜德罗普": "flag/Guadeloupe.svg",
    "马提尼克": "flag/Martinique.svg",
    "巴西": "flag/Brazil.svg",
    "阿根廷": "flag/Argentina.svg",
    "哥伦比亚": "flag/Colombia.svg",
    "秘鲁": "flag/Peru.svg",
    "智利": "flag/Chile.svg",
    "玻利维亚": "flag/Bolivia.svg",
    "巴拉圭": "flag/Paraguay.svg",
    "乌拉圭": "flag/Uruguay.svg",
    "厄瓜多尔": "flag/Ecuador.svg",
    "委内瑞拉": "flag/Venezuela.svg",
    "圭亚那": "flag/Guyana.svg",
    "苏里南": "flag/Suriname.svg",
    "法属圭亚那": "flag/French_Guiana.svg",
    "福克兰群岛": "flag/Falkland_Islands.svg",
    "澳大利亚": "flag/Australia.svg",
    "澳洲": "flag/Australia.svg",
    "新西兰": "flag/New_Zealand.svg",
    "斐济": "flag/Fiji.svg",
    "巴布亚新几内亚": "flag/Papua_New_Guinea.svg",
    "所罗门群岛": "flag/Solomon_Islands.svg",
    "瓦努阿图": "flag/Vanuatu.svg",
    "新喀里多尼亚": "flag/New_Caledonia.svg",
    "法属波利尼西亚": "flag/French_Polynesia.svg",
    "萨摩亚": "flag/Samoa.svg",
    "美属萨摩亚": "flag/American_Samoa.svg",
    "汤加": "flag/Tonga.svg",
    "基里巴斯": "flag/Kiribati.svg",
    "图瓦卢": "flag/Tuvalu.svg",
    "瑙鲁": "flag/Nauru.svg",
    "帕劳": "flag/Palau.svg",
    "密克罗尼西亚": "flag/Federated_States_of_Micronesia.svg",
    "马绍尔群岛": "flag/Marshall_Islands.svg",
    "瓦利斯和富图纳": "flag/Wallis_and_Futuna.svg",
    "纽埃": "flag/Niue.svg",
    "库克群岛": "flag/Cook_Islands.svg",
    "托克劳": "flag/Tokelau.svg",
    "皮特凯恩群岛": "flag/Pitcairn.svg",
    "诺福克岛": "flag/Norfolk_Island.svg",
    "圣诞岛": "flag/Christmas_Island.svg",
    "科科斯（基林）群岛": "flag/Cocos_Keeling_Islands.svg",
    "南非": "flag/South_Africa.svg",
    "埃及": "flag/Egypt.svg",
    "摩洛哥": "flag/Morocco.svg",
    "阿尔及利亚": "flag/Algeria.svg",
    "突尼斯": "flag/Tunisia.svg",
    "利比亚": "flag/Libya.svg",
    "苏丹": "flag/Sudan.svg",
    "南苏丹": "flag/South_Sudan.svg",
    "埃塞俄比亚": "flag/Ethiopia.svg",
    "厄立特里亚": "flag/Eritrea.svg",
    "吉布提": "flag/Djibouti.svg",
    "索马里": "flag/Somalia.svg",
    "肯尼亚": "flag/Kenya.svg",
    "坦桑尼亚": "flag/Tanzania.svg",
    "乌干达": "flag/Uganda.svg",
    "卢旺达": "flag/Rwanda.svg",
    "布隆迪": "flag/Burundi.svg",
    "尼日利亚": "flag/Nigeria.svg",
    "加纳": "flag/Ghana.svg",
    "科特迪瓦": "flag/C_te_d_Ivoire.svg",
    "塞内加尔": "flag/Senegal.svg",
    "冈比亚": "flag/Gambia.svg",
    "几内亚": "flag/Guinea.svg",
    "几内亚比绍": "flag/Guinea_Bissau.svg",
    "塞拉利昂": "flag/Sierra_Leone.svg",
    "利比里亚": "flag/Liberia.svg",
    "马里": "flag/Mali.svg",
    "布基纳法索": "flag/Burkina_Faso.svg",
    "尼日尔": "flag/Niger.svg",
    "贝宁": "flag/Benin.svg",
    "多哥": "flag/Togo.svg",
    "喀麦隆": "flag/Cameroon.svg",
    "乍得": "flag/Chad.svg",
    "中非共和国": "flag/Central_African_Republic.svg",
    "赤道几内亚": "flag/Equatorial_Guinea.svg",
    "加蓬": "flag/Gabon.svg",
    "刚果（布）": "flag/Republic_of_the_Congo.svg",
    "刚果（金）": "flag/Democratic_Republic_of_the_Congo.svg",
    "安哥拉": "flag/Angola.svg",
    "赞比亚": "flag/Zambia.svg",
    "津巴布韦": "flag/Zimbabwe.svg",
    "马拉维": "flag/Malawi.svg",
    "莫桑比克": "flag/Mozambique.svg",
    "博茨瓦纳": "flag/Botswana.svg",
    "纳米比亚": "flag/Namibia.svg",
    "莱索托": "flag/Lesotho.svg",
    "斯威士兰": "flag/Eswatini.svg",
    "马达加斯加": "flag/Madagascar.svg",
    "毛里求斯": "flag/Mauritius.svg",
    "塞舌尔": "flag/Seychelles.svg",
    "科摩罗": "flag/Comoros.svg",
    "毛里塔尼亚": "flag/Mauritania.svg",
    "圣赫勒拿": "flag/Saint_Helena.svg",
    "马约特": "flag/Mayotte.svg",
    "留尼汪": "flag/R_union.svg",
    "佛得角": "flag/Cabo_Verde.svg",
    "圣多美和普林西比": "flag/Sao_Tome_and_Principe.svg",
    "南极洲": "flag/Antarctica.svg",
    "布韦岛": "flag/Bouvet_Island.svg",
    "赫德岛和麦克唐纳群岛": "flag/Heard_Island_and_McDonald_Islands.svg",
    "南乔治亚和南桑威奇群岛": "flag/South_Georgia_and_the_South_Sandwich_Islands.svg",
    "英属印度洋领地": "flag/British_Indian_Ocean_Territory.svg",
    "法属南部领地": "flag/French_Southern_Territories.svg",
    "美国本土外小岛屿": "flag/United_States_Minor_Outlying_Islands.svg",
    "荷属加勒比区": "flag/Bonaire_Sint_Eustatius_and_Saba.svg",
    "圣皮埃尔和密克隆群岛": "flag/Saint_Pierre_and_Miquelon.svg",
    "西撒哈拉": "flag/Western_Sahara.svg",
};

const REGION_GROUP_PATTERNS = [
    { name: '香港节点', pattern: /🇭🇰|香港|(?<![A-Za-z])HKG?|hong\s*kong/i },
    {
        name: '澳门节点',
        pattern: /🇲🇴|澳门|澳門|(?<![A-Za-z])MO(?![A-Za-z])|macao|macau/i,
    },
    { name: '台湾节点', pattern: /🇹🇼|台湾|台北|高雄|(?<![A-Za-z])TWN?|taiwan/i },
    { name: '日本节点', pattern: /🇯🇵|日本|东京|大阪|京都|(?<![A-Za-z])JPN?|japan/i },
    {
        name: '新加坡节点',
        pattern: /🇸🇬|新加坡|狮城|(?<![A-Za-z])SGP?|singapore/i,
    },
    {
        name: '印尼节点',
        pattern:
            /🇮🇩|印尼|印度尼西亚|雅加达|泗水|万隆|(?<![A-Za-z])ID(?![A-Za-z])|indonesia|jakarta|surabaya|bandung/i,
    },
    {
        name: '柬埔寨节点',
        pattern: /🇰🇭|柬埔寨|金边|(?<![A-Za-z])KH(?![A-Za-z])|cambodia|phnom\s*penh/i,
    },
    {
        name: '马来西亚节点',
        pattern: /🇲🇾|马来西亚|吉隆坡|(?<![A-Za-z])MY(?![A-Za-z])|malaysia|kuala\s*lumpur/i,
    },
    {
        name: '越南节点',
        pattern: /🇻🇳|越南|胡志明市|河内|(?<![A-Za-z])VN(?![A-Za-z])|vietnam|ho\s*chi\s*minh|hanoi/i,
    },
    {
        name: '菲律宾节点',
        pattern: /🇵🇭|菲律宾|马尼拉|宿务|(?<![A-Za-z])PH(?![A-Za-z])|philippines|manila|cebu/i,
    },
    {
        name: '泰国节点',
        pattern: /🇹🇭|泰国|曼谷|芭提雅|(?<![A-Za-z])TH(?![A-Za-z])|thailand|bangkok|pattaya/i,
    },
    {
        name: '美国节点',
        pattern:
            /🇺🇸|美国|纽约|洛杉矶|旧金山|芝加哥|休斯顿|迈阿密|西雅图|波士顿|华盛顿|拉斯维加斯|圣何塞|(?<![A-Za-z])USA?|america|united\s*states/i,
    },
    { name: '韩国节点', pattern: /🇰🇷|韩国|首尔|(?<![A-Za-z])KRP?|korea/i },
    {
        name: '英国节点',
        pattern: /🇬🇧|英国|伦敦|(?<![A-Za-z])UK|united\s*kingdom|england/i,
    },
    {
        name: '德国节点',
        pattern: /🇩🇪|德国|法兰克福|(?<![A-Za-z])DE|germany/i,
    },
    { name: '法国节点', pattern: /🇫🇷|法国|巴黎|(?<![A-Za-z])FR|france/i },
    {
        name: '加拿大节点',
        pattern: /🇨🇦|加拿大|多伦多|温哥华|蒙特利尔|(?<![A-Za-z])CA(?![A-Za-z])|canada/i,
    },
    { name: '巴西节点', pattern: /🇧🇷|巴西|圣保罗|(?<![A-Za-z])BR|brazil/i },
    {
        name: '西班牙节点',
        pattern: /🇪🇸|西班牙|马德里|(?<![A-Za-z])ES|spain/i,
    },
    {
        name: '荷兰节点',
        pattern: /🇳🇱|荷兰|阿姆斯特丹|(?<![A-Za-z])NL|netherlands/i,
    },
    {
        name: '俄罗斯节点',
        pattern: /🇷🇺|俄罗斯|俄国|莫斯科|圣彼得堡|(?<![A-Za-z])RU(?![A-Za-z])|russia/i,
    },
    {
        name: '印度节点',
        pattern: /🇮🇳|印度|孟买|新德里|(?<![A-Za-z])IN(?![A-Za-z])|india/i,
    },
    {
        name: '土耳其节点',
        pattern: /🇹🇷|土耳其|伊斯坦布尔|安卡拉|(?<![A-Za-z])TR(?![A-Za-z])|turkey|türkiye/i,
    },
    {
        name: '澳洲节点',
        pattern: /🇦🇺|澳洲|澳大利亚|悉尼|(?<![A-Za-z])AU|australia/i,
    },
];

const EXTRA_TAG_DISPLAY_CONFIG = [
    {
        name: '低倍率节点',
        icon: 'common/Available.svg',
        pattern:
            /^(?!.*(?:剩|期)).*(?:(?<![\d.])0(\.[0-5]|[*×✕✖⨯⨉x倍]))|(?:[*×✕✖⨯⨉x]0)|^(?!.*(?:客户端|软件)).*下载|低倍|免费|实验性|(?<![A-Za-z])free(?![A-Za-z])/i,
    },
    {
        name: '高倍率节点',
        icon: 'common/Airport.svg',
        pattern:
            /(?:[*×✕✖⨯⨉x](?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?)|(?:(?<![\d.])(?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?(?:倍|[*×✕✖⨯⨉x]))/i,
    },
    {
        name: '家宽节点',
        icon: 'common/Home.svg',
        pattern: /家宽|住宅|原生\s*IP|家庭宽带|\bISP\b|\bRES\b|residential/i,
    },
];

const REGION_ICON_KEYS = {};
REGION_GROUP_PATTERNS.forEach((entry) => {
    const match = entry.name.match(/[\u4e00-\u9fa5]+/);
    const region = match ? match[0].replace('节点', '') : entry.name;
    const groupName = regionGroupName(region);
    REGION_ICON_KEYS[groupName] = REGION_FLAG_ICONS[region] || 'common/WorldMap.svg';
});
EXTRA_TAG_DISPLAY_CONFIG.forEach((entry) => {
    REGION_ICON_KEYS[entry.name] = entry.icon;
});
REGION_ICON_KEYS['其他节点'] = 'common/WorldMap.svg';

function resolveGroupIcon(name) {
    const groupName = String(name || '');
    if (!groupName) {
        return undefined;
    }
    const relative = COMMON_GROUP_ICON_KEYS[groupName] || REGION_ICON_KEYS[groupName];
    if (relative) {
        return `${QURE_ICON_BASE}/${relative}`;
    }
    const autoMatch = groupName.match(/^(.+) - 自动测速$/);
    if (autoMatch) {
        const regionName = `${autoMatch[1]}节点`;
        const regionIcon = REGION_ICON_KEYS[regionName];
        if (regionIcon) {
            return `${QURE_ICON_BASE}/${regionIcon}`;
        }
    }
    return undefined;
}


function parseHttpUrl(raw) {
    const text = String(raw || '').trim();
    const match = text.match(/^(https?):\/\/([^/?#]+)([^?#]*)(\?[^#]*)?(#.*)?$/i);
    if (!match) {
        return null;
    }
    const hostWithPort = match[2];
    return {
        scheme: match[1].toLowerCase(),
        hostWithPort,
        host: hostWithPort.replace(/:\d+$/, '').toLowerCase(),
        pathname: match[3] || '/',
        query: match[4] || '',
        hash: match[5] || '',
    };
}

function pinRemoteRuleUrl(sourceUrl, options) {
    const mirror = !options || options.mirror !== false;
    const raw = String(sourceUrl || '').trim();
    if (!/^https?:\/\//i.test(raw)) {
        return sourceUrl;
    }
    const parsed = parseHttpUrl(raw);
    if (!parsed) {
        return raw;
    }
    const revisions = {
        'acl4ssr/acl4ssr': PINNED_RULE_REVISIONS.ACL4SSR,
        'blackmatrix7/ios_rule_script': PINNED_RULE_REVISIONS.BLACKMATRIX,
    };
    const isRaw = parsed.host === 'raw.githubusercontent.com';
    const isGithubWeb = parsed.host === 'github.com' || parsed.host === 'www.github.com';
    const isJsdelivr = /\.jsdelivr\.net$/i.test(parsed.host);
    const parts = parsed.pathname.split('/').filter(Boolean);
    let owner;
    let repo;
    let ref;
    let rest;
    if (isRaw) {
        if (parts.length < 4) {
            return raw;
        }
        owner = parts[0];
        repo = parts[1];
        if (parts[2] === 'refs' && parts[3] === 'heads' && parts.length >= 5) {
            ref = parts[4];
            rest = parts.slice(5);
        } else {
            ref = parts[2];
            rest = parts.slice(3);
        }
    } else if (isGithubWeb) {
        const marker = parts[2];
        if (parts.length < 5 || (marker !== 'blob' && marker !== 'raw')) {
            return raw;
        }
        owner = parts[0];
        repo = parts[1];
        if (parts[3] === 'refs' && parts[4] === 'heads' && parts.length >= 6) {
            ref = parts[5];
            rest = parts.slice(6);
        } else {
            ref = parts[3];
            rest = parts.slice(4);
        }
    } else if (isJsdelivr) {
        if (parts[0] !== 'gh' || parts.length < 4) {
            return raw;
        }
        owner = parts[1];
        const repoRef = parts[2] || '';
        const at = repoRef.lastIndexOf('@');
        if (at <= 0 || at === repoRef.length - 1) {
            return raw;
        }
        repo = repoRef.slice(0, at);
        ref = repoRef.slice(at + 1);
        rest = parts.slice(3);
    } else {
        return raw;
    }
    if (!owner || !repo || !ref || rest.length === 0) {
        return raw;
    }
    const revision = revisions[`${owner.toLowerCase()}/${repo.toLowerCase()}`];
    const finalRef = revision || ref;
    if (mirror) {
        const mirrorHost = isJsdelivr ? parsed.host : 'cdn.jsdelivr.net';
        return `https://${mirrorHost}/gh/${owner}/${repo}@${finalRef}/${rest.join('/')}`;
    }
    return `https://raw.githubusercontent.com/${owner}/${repo}/${finalRef}/${rest.join('/')}`;
}

const ACL4SSR_ROOT_PROVIDER_FILES = new Set([
    'apple',
    'banad',
    'baneasylist',
    'baneasylistchina',
    'baneasyprivacy',
    'banprogramad',
    'chinacompanyip',
    'chinadomain',
    'chinaip',
    'chinaipv6',
    'chinamedia',
    'download',
    'localareanetwork',
    'mjj',
    'proxylite',
    'proxygfwlist',
    'proxymedia',
    'unban',
]);

const ACL4SSR_IPCIDR_PROVIDER_FILES = new Set([
    'amazonip',
    'chinacompanyip',
    'chinaip',
    'chinaipv6',
    'netflixip',
]);

const ACL4SSR_ROOT_LIST_ONLY_FILES = new Set([
    'localareanetwork',
    'banad',
    'banprogramad',
    'chinamedia',
    'proxymedia',
    'chinadomain',
    'download',
    'unban',
]);

function toClashRuleProviderUrl(sourceUrl) {
    if (!/^https?:\/\//i.test(String(sourceUrl || ''))) {
        return sourceUrl;
    }
    const parsed = parseHttpUrl(sourceUrl);
    if (!parsed) {
        return sourceUrl;
    }
    const mirrorMatch =
        parsed.host === 'cdn.jsdelivr.net'
            ? parsed.pathname.match(/^\/gh\/([^/@]+)\/([^/@]+)@([^/]+)\/(.+)$/)
            : null;
    const pathParts = mirrorMatch
        ? [mirrorMatch[1], mirrorMatch[2], mirrorMatch[3]].concat(mirrorMatch[4].split('/'))
        : parsed.pathname.split('/').filter(Boolean);
    const isGithubRaw = parsed.host === 'raw.githubusercontent.com';
    if (!isGithubRaw && !mirrorMatch) {
        return sourceUrl;
    }
    const owner = pathParts[0] || '';
    const repo = pathParts[1] || '';
    if (owner.toLowerCase() !== 'acl4ssr' || repo.toLowerCase() !== 'acl4ssr') {
        return sourceUrl;
    }
    const repoPath = '/' + pathParts.slice(3).join('/');
    if (!/\/Clash\/.*\.(list|txt)$/i.test(repoPath)) {
        return sourceUrl;
    }
    const fileSegment = repoPath.split('/').pop() || '';
    const fileName = fileSegment.replace(/\.(list|txt)$/i, '');
    if (/\/Clash\/[^/]+\.(list|txt)$/i.test(repoPath) && ACL4SSR_ROOT_LIST_ONLY_FILES.has(fileName.toLowerCase())) {
        return sourceUrl;
    }
    let newPath;
    if (/\/Clash\/Ruleset\//i.test(repoPath)) {
        newPath = repoPath
            .replace(/\/Clash\/Ruleset\//i, '/Clash/Providers/Ruleset/')
            .replace(/\.(list|txt)$/i, '.yaml');
    } else if (ACL4SSR_ROOT_PROVIDER_FILES.has(fileName.toLowerCase())) {
        newPath = repoPath
            .replace(/\/Clash\//i, '/Clash/Providers/')
            .replace(/\.(list|txt)$/i, '.yaml');
    } else {
        newPath = repoPath
            .replace(/\/Clash\//i, '/Clash/Providers/Ruleset/')
            .replace(/\.(list|txt)$/i, '.yaml');
    }
    if (mirrorMatch) {
        return `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${mirrorMatch[3]}${newPath}`;
    }
    return `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${pathParts[2]}${newPath}`;
}

function isMrsProviderUrl(providerUrl) {
    const parsed = parseHttpUrl(providerUrl);
    return Boolean(parsed && /\.mrs$/i.test(parsed.pathname));
}

function getRuleProviderBehavior(providerUrl) {
    const parsed = parseHttpUrl(providerUrl);
    if (!parsed) {
        return 'classical';
    }
    const pathname = parsed.pathname;
    if (/\.mrs$/i.test(pathname)) {
        return /\/geoip\//i.test(pathname) ? 'ipcidr' : 'domain';
    }
    const segment = pathname.split('/').pop() || '';
    const fileName = segment.replace(/\.(yaml|yml|list|txt|conf)$/i, '');
    if (ACL4SSR_IPCIDR_PROVIDER_FILES.has(fileName.toLowerCase())) {
        return 'ipcidr';
    }
    return 'classical';
}

function getProviderNameHint(providerUrl) {
    const parsed = parseHttpUrl(providerUrl);
    if (!parsed) {
        return 'rs';
    }
    const segment = parsed.pathname.split('/').pop() || '';
    const fileName = segment.replace(/\.(yaml|yml|list|txt|conf|mrs)$/i, '');
    if (!fileName) {
        return 'rs';
    }
    return fileName.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
}

function parseIniSections(templateText) {
    const lines = String(templateText || '').split(/\r?\n/);
    const sections = new Map();
    let currentSection = 'custom';
    for (let i = 0; i < lines.length; i += 1) {
        const rawLine = lines[i];
        const line = rawLine.trim();
        if (!line || line.startsWith(';') || line.startsWith('#')) {
            continue;
        }
        const sectionMatch = line.match(/^\[(.+)]$/);
        if (sectionMatch) {
            currentSection = sectionMatch[1].trim().toLowerCase();
            if (!sections.has(currentSection)) {
                sections.set(currentSection, []);
            }
            continue;
        }
        if (!sections.has(currentSection)) {
            sections.set(currentSection, []);
        }
        sections.get(currentSection).push(rawLine);
    }
    return sections;
}

function parseGroupLine(line) {
    const parts = line.split('=');
    if (parts.length < 2) {
        return null;
    }
    const name = parts[0].trim();
    const bodyParts = parts
        .slice(1)
        .join('=')
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean);
    if (bodyParts.length === 0) {
        return null;
    }
    const type = bodyParts[0];
    const members = [];
    const options = {};
    bodyParts.slice(1).forEach((part) => {
        if (part.includes('=')) {
            const pair = part.split(/=(.*)/, 2);
            options[(pair[0] || '').trim()] = (pair[1] || '').trim();
        } else {
            members.push(part);
        }
    });
    return { name, type, members, filters: [], options };
}

function parseRuleLine(line) {
    const parts = line
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean);
    if (parts.length < 2) {
        return null;
    }
    return {
        type: parts[0].toLowerCase(),
        value: parts.length > 2 ? parts[1] : '',
        policy: parts.length > 2 ? parts[2] : parts[1],
        extras: parts.length > 3 ? parts.slice(3) : [],
    };
}

function parseAclRuleSetLine(line) {
    const raw = line.replace(/^ruleset=/i, '');
    const parts = raw.split(',').map((part) => part.trim());
    if (parts.length < 2) {
        return null;
    }
    const policy = parts[0];
    let source = parts.slice(1).join(',');
    source = source.replace(/^(clash-classic|clash):/i, '');
    if (source.startsWith('[]')) {
        const inlineValue = source.slice(2);
        const inlineParts = inlineValue
            .split(',')
            .map((part) => part.trim())
            .filter(Boolean);
        const type = (inlineParts[0] || '').toLowerCase();
        return {
            type,
            value: inlineParts[1] || '',
            policy,
            source: 'inline',
            extras: inlineParts.slice(2),
        };
    }
    return {
        type: 'rule-set',
        value: pinRemoteRuleUrl(source),
        policy,
        source: 'remote',
        extras: [],
    };
}

function parseAclProxyGroupLine(line) {
    const raw = line.replace(/^custom_proxy_group=/i, '');
    const parts = raw
        .split('`')
        .map((part) => part.trim())
        .filter(Boolean);
    if (parts.length < 2) {
        return null;
    }
    const name = parts[0];
    const type = parts[1];
    const members = [];
    const filters = [];
    const options = {};
    parts.slice(2).forEach((part) => {
        if (part.startsWith('[]')) {
            members.push(part.slice(2));
            return;
        }
        if (/^https?:\/\//i.test(part)) {
            options.url = part;
            return;
        }
        if (/^\d+(?:,\s*\d*)*$/.test(part)) {
            const nums = part
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean)
                .map(Number);
            if (nums.length > 0) {
                if (!options.interval) {
                    options.interval = nums[0];
                }
                if (nums.length > 1 && !options.tolerance) {
                    options.tolerance = nums[1];
                }
            }
            return;
        }
        if (part === '.*' || (part.startsWith('(') && part.endsWith(')'))) {
            const filterValue = part === '.*' ? '.*' : part.slice(1, -1);
            filters.push(filterValue);
            return;
        }
        if (part === ',') {
            return;
        }
        if (part && !part.includes('=')) {
            if (/[*+[\]?|]/.test(part)) {
                filters.push(part);
            } else {
                members.push(part);
            }
        }
    });
    return { name, type, members, filters, options };
}

function parseIniTemplateModel(templateText, proxyNames, options) {
    const sections = parseIniSections(templateText);
    const aclCustomLines = sections.get('custom') || [];
    const parsedAclGroups = aclCustomLines
        .filter((line) => /^custom_proxy_group=/i.test(line.trim()))
        .map(parseAclProxyGroupLine)
        .filter(Boolean);
    const parsedAclRules = aclCustomLines
        .filter((line) => /^ruleset=/i.test(line.trim()))
        .map(parseAclRuleSetLine)
        .filter(Boolean);
    const groups = (sections.get('proxy group') || [])
        .map(parseGroupLine)
        .filter(Boolean)
        .concat(parsedAclGroups);
    const rules = (sections.get('rule') || [])
        .map(parseRuleLine)
        .filter(Boolean)
        .concat(parsedAclRules);
    return {
        meta: {
            name: (options && options.name) || 'MiSub',
            source: 'ini',
            target: 'clash',
            ruleLevel: (options && options.ruleLevel) || 'full',
            isMeta: true,
        },
        proxies: proxyNames.map((name) => ({ name })),
        groups,
        rules,
    };
}

function resolveGroupFilters(model) {
    const proxyNames = model.proxies.map((p) => p.name || p.tag).filter(Boolean);
    model.groups.forEach((group) => {
        const isRegionGroup = Object.prototype.hasOwnProperty.call(REGION_ICON_KEYS, group.name);
        if (isRegionGroup && Array.isArray(group.members)) {
            group.members = group.members.filter((name) => !isMisubInfoPlaceholderName(name));
        }
        if (!Array.isArray(group.filters) || group.filters.length === 0) {
            return;
        }
        group.members = group.members || [];
        const currentMembers = new Set(group.members);
        const candidateNames = isRegionGroup
            ? proxyNames.filter((name) => !isMisubInfoPlaceholderName(name))
            : proxyNames;
        group.filters.forEach((filter) => {
            if (filter === '.*') {
                candidateNames.forEach((name) => currentMembers.add(name));
                return;
            }
            try {
                const regex = new RegExp(filter, 'i');
                candidateNames.forEach((name) => {
                    if (regex.test(name)) {
                        currentMembers.add(name);
                    }
                });
            } catch (e) {
            }
        });
        group.members = Array.from(currentMembers);
    });
}

function normalizeGroupSemanticName(name) {
    return String(name || '')
        .replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '')
        .replace(/[\s_-]+/g, '')
        .replace(/节点/g, '')
        .toLowerCase();
}

function hasEquivalentRegionGroup(model, region) {
    const regionTags = new Set(region.tags || []);
    const normalizedRegionName = normalizeGroupSemanticName(region.name);
    return model.groups.some((group) => {
        const normalizedGroupName = normalizeGroupSemanticName(group.name);
        if (normalizedGroupName === normalizedRegionName) {
            return true;
        }
        const members = Array.isArray(group.members) ? group.members : [];
        if (members.length === 0) {
            return false;
        }
        const overlapCount = members.filter((member) => regionTags.has(member)).length;
        return overlapCount > 0 && overlapCount === members.length && overlapCount === regionTags.size;
    });
}

function dedupeGroupsByName(model) {
    const mergedGroups = [];
    const seen = new Map();
    model.groups.forEach((group) => {
        const name = String(group.name || '').trim();
        if (!name) {
            return;
        }
        if (!seen.has(name)) {
            const normalized = {
                ...group,
                name,
                members: Array.isArray(group.members)
                    ? Array.from(new Set(group.members.filter(Boolean)))
                    : [],
                filters: Array.isArray(group.filters)
                    ? Array.from(new Set(group.filters.filter(Boolean)))
                    : [],
                options: isPlainObject(group.options) ? { ...group.options } : {},
            };
            seen.set(name, normalized);
            mergedGroups.push(normalized);
            return;
        }
        const existing = seen.get(name);
        existing.members = Array.from(
            new Set([].concat(existing.members || [], (group.members || []).filter(Boolean)))
        );
        existing.filters = Array.from(
            new Set([].concat(existing.filters || [], (group.filters || []).filter(Boolean)))
        );
        existing.options = {
            ...(existing.options || {}),
            ...(isPlainObject(group.options) ? group.options : {}),
        };
        if ((!existing.type || existing.type === 'select') && group.type) {
            existing.type = group.type;
        }
    });
    model.groups = mergedGroups;
}

const ALL_GROUPS_PLACEHOLDER_EXCLUDED = new Set([
    '节点选择',
    '总出口',
    'DIRECT',
    DIRECT_SELECT_GROUP,
    DIRECT_WHITELIST_GROUP,
    '全球直连',
    '漏网之鱼',
    '广告过滤',
    '广告拦截',
    '隐私防护',
]);

function expandMagicPlaceholders(model) {
    const regionNames = Array.from(
        new Set(
            model.groups
                .filter((g) => g.type === 'url-test' && !g.name.includes('自动'))
                .map((g) => g.name)
        )
    );
    const protocolNames = Array.from(
        new Set(
            model.groups
                .filter((g) => g.name.includes('节点') && !regionNames.includes(g.name))
                .map((g) => g.name)
        )
    );
    const availableGroupNames = model.groups
        .map((g) => g.name)
        .filter((name) => name && !ALL_GROUPS_PLACEHOLDER_EXCLUDED.has(name));
    const allProxyGroupNames = availableGroupNames
        .filter((name) => name.endsWith('节点'))
        .concat(availableGroupNames.filter((name) => !name.endsWith('节点')));
    model.groups.forEach((group) => {
        if (!Array.isArray(group.members)) {
            return;
        }
        const newMembers = [];
        const existingMembers = new Set(
            group.members.filter((member) => !String(member).startsWith('<%'))
        );
        group.members.forEach((member) => {
            if (member === '<%regionStrategyChain%>') {
                newMembers.push(...regionNames);
            } else if (member === '<%protocolStrategyChain%>') {
                newMembers.push(...protocolNames);
            } else if (member === '<%allProxyGroups%>') {
                allProxyGroupNames.forEach((name) => {
                    if (name === group.name || existingMembers.has(name)) {
                        return;
                    }
                    existingMembers.add(name);
                    newMembers.push(name);
                });
            } else {
                newMembers.push(member);
            }
        });
        group.members = newMembers;
    });
}

function findSemanticTarget(member, validTargetNames) {
    if (validTargetNames.has(member)) {
        return member;
    }
    const normalized = normalizeGroupSemanticName(member);
    if (!normalized) {
        return null;
    }
    for (const target of validTargetNames) {
        if (normalizeGroupSemanticName(target) === normalized) {
            return target;
        }
    }
    return null;
}

function ensureGroupIcons(model) {
    model.groups.forEach((group) => {
        if (group.icon) {
            return;
        }
        const icon = resolveGroupIcon(group.name);
        if (icon) {
            group.icon = icon;
        }
    });
}

function pruneInvalidMembers(model) {
    const validTargetNames = new Set([
        ...model.groups.map((g) => g.name),
        ...model.proxies.map((p) => p.name || p.tag),
        'DIRECT',
        'REJECT',
    ]);
    model.groups.forEach((group) => {
        if (Array.isArray(group.members)) {
            group.members = Array.from(
                new Set(
                    group.members
                        .map((member) => findSemanticTarget(member, validTargetNames))
                        .filter(Boolean)
                )
            );
        }
    });
}

function pruneEmptyGroups(model) {
    let changed = true;
    while (changed) {
        changed = false;
        const emptyGroupNames = new Set(
            model.groups
                .filter((g) => !Array.isArray(g.members) || g.members.length === 0)
                .map((g) => g.name)
        );
        if (emptyGroupNames.size === 0) {
            break;
        }
        const initialCount = model.groups.length;
        model.groups = model.groups.filter((g) => !emptyGroupNames.has(g.name));
        if (model.groups.length !== initialCount) {
            changed = true;
        }
        model.groups.forEach((group) => {
            if (Array.isArray(group.members)) {
                const newMembers = group.members.filter((m) => !emptyGroupNames.has(m));
                if (newMembers.length !== group.members.length) {
                    group.members = newMembers;
                    changed = true;
                }
            }
        });
        const initialRuleCount = model.rules.length;
        model.rules = model.rules.filter((rule) => !emptyGroupNames.has(rule.policy));
        if (model.rules.length !== initialRuleCount) {
            changed = true;
        }
    }
}

const DOMESTIC_AI_GROUP = '国内 AI';

function isAiGroupName(name) {
    const value = String(name || '');
    if (value === DOMESTIC_AI_GROUP) {
        return false;
    }
    return /人工智能|智能\s*ai|(?:^|[^a-z])(ai|claude|openai|gemini|grok|mistral|deepseek|perplexity|copilot)(?=$|[^a-z])/i.test(
        value
    );
}

function proxyOnlyMembers(members) {
    return Array.from(
        new Set(
            (Array.isArray(members) ? members : []).filter(
                (member) => !['DIRECT', 'REJECT-DROP', 'PASS'].includes(String(member).toUpperCase())
            )
        )
    );
}

function ensureAiPolicy(model) {
    const aiGroups = model.groups.filter((group) => isAiGroupName(group.name));
    const mainGroup = model.groups.find(
        (group) => !isAiGroupName(group.name) && /选择|proxy|default|global|main/i.test(group.name)
    );
    const fallbackMembers = proxyOnlyMembers(mainGroup ? mainGroup.members : []);
    const preferredMembers = proxyOnlyMembers(aiGroups[0] ? aiGroups[0].members : []);
    const nodeMembers = model.proxies.map((proxy) => proxy.name || proxy.tag).filter(Boolean);
    const aiMembers = Array.from(
        new Set(
            [].concat(
                preferredMembers.length > 0 ? preferredMembers : fallbackMembers,
                preferredMembers.length > 0 || fallbackMembers.length > 0 ? [] : nodeMembers
            )
        )
    );
    const nodeCandidates = aiMembers.length > 0 ? aiMembers : ['REJECT'];
    aiGroups.forEach((group) => {
        group.members = proxyOnlyMembers(group.members);
        if (group.members.length === 0) {
            group.members = ['REJECT'];
        }
    });
    const existingNames = new Set(model.groups.map((group) => group.name));
    if (!existingNames.has(AI_AUTO_GROUP)) {
        model.groups.push({
            name: AI_AUTO_GROUP,
            type: 'url-test',
            members: nodeCandidates,
            filters: [],
            options: {
                url: 'https://cp.cloudflare.com/generate_204',
                interval: 300,
                tolerance: 50,
            },
        });
        existingNames.add(AI_AUTO_GROUP);
    }
    if (!existingNames.has(AI_SELECT_GROUP)) {
        model.groups.push({
            name: AI_SELECT_GROUP,
            type: 'select',
            members: [AI_AUTO_GROUP],
        });
        existingNames.add(AI_SELECT_GROUP);
    }
    AI_SERVICE_RULES.forEach((service) => {
        if (!existingNames.has(service.name)) {
            model.groups.push({
                name: service.name,
                type: 'select',
                members: [AI_AUTO_GROUP],
                filters: [],
                options: {},
            });
            existingNames.add(service.name);
        }
    });
    const existingRuleValues = new Set(model.rules.map((rule) => `${rule.type}|${rule.value}`));
    const aiRules = [];
    const pushAiRule = (domain, policy) => {
        const key = `domain-suffix|${domain}`;
        if (existingRuleValues.has(key)) {
            return;
        }
        existingRuleValues.add(key);
        aiRules.push({
            type: 'domain-suffix',
            value: domain,
            policy,
            source: 'inline',
            extras: [],
            injected: true,
        });
    };
    AI_SERVICE_RULES.forEach((service) => {
        service.domains.forEach((domain) => pushAiRule(domain, service.name));
    });
    AI_EXTRA_DOMAIN_SUFFIXES.forEach((domain) => pushAiRule(domain, AI_SELECT_GROUP));
    model.rules = model.rules.concat(aiRules);
}

function buildTemplateModel(templateId, proxyNames, config) {
    const template = MISUB_TEMPLATE_REGISTRY[templateId];
    if (!template) {
        throw new Error(`[MiSub Rules] 未知模板预设: ${templateId}`);
    }
    const ruleLevel = String(config.templateRuleLevel || 'full').toLowerCase();
    const model = parseIniTemplateModel(template.content, proxyNames, {
        name: template.name,
        ruleLevel,
    });
    const normalizedLevel = (model.meta.ruleLevel || '').toLowerCase();
    const isCustomOrNone = !normalizedLevel || normalizedLevel === 'none';

    resolveGroupFilters(model);

    if (!model.groups.some((group) => group.name === DNS_PROXY_GROUP)) {
        const hasAuto = model.groups.some((group) => String(group.name || '').includes(AUTO_SELECT_GROUP));
        if (!hasAuto) {
            const names = model.proxies.map((proxy) => proxy.name || proxy.tag).filter(Boolean);
            model.groups.push({
                name: DNS_PROXY_GROUP,
                type: 'url-test',
                members: names.length > 0 ? names : ['REJECT'],
                filters: [],
                hidden: true,
                options: {
                    url: 'https://cp.cloudflare.com/generate_204',
                    interval: 300,
                    tolerance: 50,
                },
            });
        }
    }

    if (!isCustomOrNone) {
        ensureAiPolicy(model);
    }

    if (!isCustomOrNone && proxyNames.length > 0) {
        const regions = groupNodeNamesByRegion(proxyNames, config);
        regions.forEach((region) => {
            if (!Array.isArray(region.tags) || region.tags.length === 0) {
                return;
            }
            if (hasEquivalentRegionGroup(model, region)) {
                return;
            }
            model.groups.push({
                name: region.name,
                type: 'url-test',
                members: region.tags,
                hidden: true,
                options: {
                    url: 'https://cp.cloudflare.com/generate_204',
                    interval: '300',
                    tolerance: '50',
                },
            });
        });
    }

    model.groups.forEach((group) => {
        const type = String(group.type || '').toLowerCase();
        if (type === 'url-test' || type === 'urltest' || type === 'auto-test') {
            group.hidden = true;
        }
    });

    expandMagicPlaceholders(model);

    if (normalizedLevel && normalizedLevel !== 'none') {
        const mainGroupCandidates = model.groups.filter((g) =>
            /选择|Proxy|Default|Global|Main|select/i.test(g.name)
        );
        if (mainGroupCandidates.length > 0) {
            const targetGroup = mainGroupCandidates[0];
            if (targetGroup.members.length === 0) {
                const availableGroups = model.groups
                    .filter(
                        (g) =>
                            g.name !== targetGroup.name &&
                            (g.type === 'url-test' || g.type === 'fallback')
                    )
                    .map((g) => g.name);
                targetGroup.members.push(...availableGroups);
            }
        }
    }

    model.groups = appendFallbackTailRegions(
        model.groups,
        model.groups.map((group) => group.name),
        'members'
    );

    dedupeGroupsByName(model);
    ensureGroupIcons(model);
    pruneInvalidMembers(model);
    pruneEmptyGroups(model);

    const ruleProviders = {};
    const ruleProviderMap = new Map();
    let providerCounter = 0;
    model.rules.forEach((rule) => {
        const type = String(rule.type || '').toUpperCase();
        if (type !== 'RULE-SET' || !rule.value || !/^https?:\/\//i.test(rule.value)) {
            return;
        }
        const providerUrl = toClashRuleProviderUrl(rule.value);
        if (ruleProviderMap.has(providerUrl)) {
            return;
        }
        const nameHint = getProviderNameHint(providerUrl);
        const providerName = `${nameHint}_${providerCounter++}`;
        ruleProviderMap.set(providerUrl, providerName);
        const usesTextList = /\.(list|txt)$/i.test(providerUrl);
        const usesMrs = isMrsProviderUrl(providerUrl);
        ruleProviders[providerName] = {
            type: 'http',
            behavior: getRuleProviderBehavior(providerUrl),
            url: providerUrl,
            path: `./ruleset/${providerName}.${usesTextList ? 'list' : usesMrs ? 'mrs' : 'yaml'}`,
            interval: 86400,
            ...(usesTextList ? { format: 'text' } : {}),
            ...(usesMrs ? { format: 'mrs' } : {}),
        };
    });

    const entries = [];
    model.rules.forEach((rule) => {
        const type = String(rule.type || '').toUpperCase();
        if (!type) {
            return;
        }
        let line;
        if (type === 'MATCH' || type === 'FINAL') {
            line = `MATCH,${rule.policy}`;
        } else if (type === 'GEOIP') {
            line = `GEOIP,${rule.value || 'CN'},${rule.policy}`;
        } else if (type === 'RULE-SET') {
            const providerUrl = toClashRuleProviderUrl(rule.value);
            const providerName = ruleProviderMap.get(providerUrl) || rule.value;
            line = `RULE-SET,${providerName},${rule.policy}`;
        } else {
            line = `${type},${rule.value},${rule.policy}`;
        }
        entries.push({
            line,
            category: rule.injected ? 'ai' : 'template',
            service: rule.injected ? rule.policy : TARGET_TO_SERVICE_ID[rule.policy] || null,
            source: rule.source === 'remote' ? 'template:remote' : 'template:inline',
            injected: Boolean(rule.injected),
        });
    });

    const groups = model.groups
        .filter(
            (group) =>
                (Array.isArray(group.members) && group.members.length > 0) ||
                (Array.isArray(group.filters) && group.filters.length > 0)
        )
        .map((group) => {
            const groupType = mapGroupType(group.type);
            const groupIcon = group.icon || resolveGroupIcon(group.name);
            return {
                name: group.name,
                type: groupType,
                proxies: filterAutoSelectMembers(group),
                ...(Array.isArray(group.filters) && group.filters.length > 0
                    ? { filter: group.filters.join('|') }
                    : {}),
                ...(groupIcon ? { icon: groupIcon } : {}),
                ...(group.hidden ? { hidden: true } : {}),
                ...(isPlainObject(group.options) ? group.options : {}),
            };
        });

    return { entries, providers: ruleProviders, groups };
}

function mapGroupType(type) {
    const normalized = String(type || '')
        .trim()
        .toLowerCase();
    if (
        normalized === 'url-test' ||
        normalized === 'fallback' ||
        normalized === 'load-balance' ||
        normalized === 'select'
    ) {
        return normalized;
    }
    return 'select';
}

function filterAutoSelectMembers(group) {
    const type = mapGroupType(group.type);
    const members = Array.isArray(group.members) ? group.members.filter(Boolean) : [];
    if (!['url-test', 'fallback', 'load-balance'].includes(type)) {
        return members;
    }
    return members.filter(
        (member) =>
            !['DIRECT', 'REJECT', 'REJECT-DROP', 'PASS'].includes(String(member).toUpperCase())
    );
}


const GROUP_HEALTH_OPTIONS = Object.freeze({
    url: 'https://cp.cloudflare.com/generate_204',
    interval: 600,
    timeout: 3000,
    tolerance: 50,
    lazy: true,
    'max-failed-times': 3,
    'empty-fallback': 'REJECT',
});

const AI_HEALTH_OPTIONS = Object.freeze({
    url: 'https://api.openai.com/v1/models',
    interval: 300,
    timeout: 5000,
    tolerance: 50,
    lazy: false,
    'expected-status': '200/401',
});

const DIRECT_HEALTH_URL = 'http://connectivitycheck.platform.hicloud.com/generate_204';
const DIRECT_HEALTH_OPTIONS = Object.freeze({
    url: DIRECT_HEALTH_URL,
    interval: 600,
    timeout: 3000,
    lazy: true,
});

const AI_PREFERRED_REGION_GROUPS = ['美国节点', '日本节点'];
const TOR_PREFERRED_REGION_GROUPS = [
    '新加坡节点',
    '日本节点',
    '台湾节点',
    '美国节点',
    '德国节点',
    '荷兰节点',
    '芬兰节点',
];
const RATE_HOME_GROUP_NAMES = ['低倍率节点', '高倍率节点', '家宽节点'];
const OTHER_REGION_GROUP = '其他节点';
const FALLBACK_TAIL_REGIONS = Object.freeze(['新加坡节点', '台湾节点']);
const FALLBACK_TAIL_EXCLUDED_GROUPS = new Set([
    'Disney+自动',
    'Prime Video自动',
    'HBO Max自动',
    'Hulu自动',
    'Bahamut自动',
    'Emby自动',
    'Netflix自动',
    'Crypto自动',
    'Spotify自动',
    'EHentai自动',
    'PayPal自动',
    STEAM_AUTO_GROUP,
]);
const TOR_MANUAL_EXCLUDED_GROUPS = new Set([
    TOR_SELECT_GROUP,
    TOR_AUTO_GROUP,
    MANUAL_SELECT_GROUP,
    DEFAULT_SELECT_GROUP,
    DEFAULT_RELAY_GROUP,
    DIRECT_SELECT_GROUP,
    DNS_PROXY_GROUP,
    '广告过滤',
    '隐私防护',
    'DIRECT',
    'REJECT',
]);
const MEDIA_FALLBACK_REGIONS = Object.freeze({
    'Disney+': ['美国', '日本', '新加坡', '台湾', '香港', '韩国'],
    'Prime Video': ['美国', '日本', '英国', '德国', '加拿大', '新加坡', '澳洲'],
    'HBO Max': ['美国', '加拿大', '巴西', '墨西哥', '西班牙', '法国', '德国'],
    Hulu: ['美国'],
    Bahamut: ['台湾'],
});

function groupHealthOptions() {
    return { ...GROUP_HEALTH_OPTIONS };
}
function directHealthOptions() {
    return { ...DIRECT_HEALTH_OPTIONS };
}
function aiHealthOptions() {
    return { ...AI_HEALTH_OPTIONS };
}

const MISUB_REGION_PRIORITY = new Map(
    Object.keys(MISUB_REGION_KEYWORD_TABLE).map((region, index) => [region, index])
);

const MISUB_REGION_KEYWORD_INDEX = (() => {
    const long = new Map();
    const short = new Map();
    Object.entries(MISUB_REGION_KEYWORD_TABLE).forEach(([region, keywords]) => {
        (keywords || []).forEach((keyword) => {
            const normalized = String(keyword).toLowerCase();
            const isShortAlpha = normalized.length <= 3 && /^[a-z]+$/.test(normalized);
            const bucket = isShortAlpha ? short : long;
            if (!bucket.has(normalized)) {
                bucket.set(normalized, region);
            }
        });
    });
    return { long, short };
})();

function buildMisubRegionTrie(entries) {
    const root = { children: new Map(), region: null, length: 0, priority: Infinity };
    for (const [keyword, region] of entries) {
        let node = root;
        for (let i = 0; i < keyword.length; i += 1) {
            const char = keyword[i];
            let next = node.children.get(char);
            if (!next) {
                next = { children: new Map(), region: null, length: 0, priority: Infinity };
                node.children.set(char, next);
            }
            node = next;
        }
        if (!node.region) {
            node.region = region;
            node.length = keyword.length;
            node.priority = MISUB_REGION_PRIORITY.get(region);
            if (node.priority === undefined) {
                node.priority = Infinity;
            }
        }
    }
    return root;
}

const MISUB_LONG_REGION_TRIE = buildMisubRegionTrie(MISUB_REGION_KEYWORD_INDEX.long);
const MISUB_SHORT_REGION_TRIE = buildMisubRegionTrie(MISUB_REGION_KEYWORD_INDEX.short);

function isMisubAsciiLowerCode(code) {
    return code >= 97 && code <= 122;
}

function pickMisubRegionFromTrie(text, trie, requireWordBoundary) {
    let bestRegion = null;
    let bestLength = 0;
    let bestPriority = Infinity;
    for (let start = 0; start < text.length; start += 1) {
        if (requireWordBoundary && start > 0 && isMisubAsciiLowerCode(text.charCodeAt(start - 1))) {
            continue;
        }
        let node = trie;
        for (let i = start; i < text.length; i += 1) {
            const next = node.children.get(text[i]);
            if (!next) {
                break;
            }
            node = next;
            if (!node.region) {
                continue;
            }
            if (requireWordBoundary && i + 1 < text.length && isMisubAsciiLowerCode(text.charCodeAt(i + 1))) {
                continue;
            }
            if (
                node.length > bestLength ||
                (node.length === bestLength && node.priority < bestPriority)
            ) {
                bestRegion = node.region;
                bestLength = node.length;
                bestPriority = node.priority;
            }
        }
    }
    return bestRegion;
}

const MISUB_INFO_PLACEHOLDER_NAME_PATTERN =
    /(剩余流量|流量剩余|套餐(?:到期|余量|信息|流量|重置)|到期时间|过期时间|距离(?:重置|下次)|官网(?:地址|网站)?|最新网址|发布页|续费|官方(?:网站|群|频道|地址)|节点全部超时|全部超时|(?:请|立即)更新(?:订阅|软件)|重新获取订阅|订阅(?:到期|已过期)|售后|公告)|^\s*(?:traffic|expires?|expiration|remaining|reset|website|official)\b/i;

const MISUB_TRAFFIC_SIZE_TOKEN_PATTERN = /\d+(?:\.\d+)?\s*(?:KiB|MiB|GiB|TiB|KB|MB|GB|TB|PB)(?![A-Za-z])/gi;

/**
 * 判断节点名是否为订阅附加的流量/到期/公告信息占位伪节点。
 * 这类条目不是真实出口节点，不能参与国家/地区分组识别，
 * 否则例如「剩余流量：100 GB」会因 GB 被识别为英国并生成空的国家分组。
 */
function isMisubInfoPlaceholderName(nodeName) {
    const name = String(nodeName || '').trim();
    if (!name) {
        return false;
    }
    return MISUB_INFO_PLACEHOLDER_NAME_PATTERN.test(name);
}

function stripMisubTrafficSizeTokens(nodeName) {
    return String(nodeName || '').replace(MISUB_TRAFFIC_SIZE_TOKEN_PATTERN, ' ');
}

function extractMisubNodeRegion(nodeName) {
    if (!nodeName || typeof nodeName !== 'string') {
        return '其他';
    }
    const normalized = stripMisubTrafficSizeTokens(nodeName).toLowerCase();
    let region = pickMisubRegionFromTrie(normalized, MISUB_LONG_REGION_TRIE, false);
    if (!region) {
        region = pickMisubRegionFromTrie(normalized, MISUB_SHORT_REGION_TRIE, true);
    }
    return region || '其他';
}

function normalizeRegionOverrides(overrides) {
    if (!Array.isArray(overrides)) {
        return [];
    }
    return overrides
        .map((rule) => {
            if (!rule || !rule.pattern || !rule.region) {
                return null;
            }
            try {
                const flags = String(rule.flags || 'i').replace(/[gy]/g, '') || 'i';
                return {
                    pattern: new RegExp(rule.pattern, flags),
                    region: String(rule.region).trim(),
                };
            } catch (e) {
                return null;
            }
        })
        .filter(Boolean);
}

function groupNodeNamesByRegion(proxyNames, config) {
    const groups = new Map();
    const regionOverrides = normalizeRegionOverrides(config ? config.regionOverrides : []);
    const realProxyNames = (Array.isArray(proxyNames) ? proxyNames : []).filter(
        (tagName) => !isMisubInfoPlaceholderName(tagName)
    );
    realProxyNames.forEach((tagName) => {
        let region = '其他';
        const override = regionOverrides.find((rule) => rule.pattern.test(tagName));
        if (override) {
            region = override.region;
        } else {
            for (let i = 0; i < REGION_GROUP_PATTERNS.length; i += 1) {
                const entry = REGION_GROUP_PATTERNS[i];
                if (entry.pattern.test(tagName)) {
                    const match = entry.name.match(/[\u4e00-\u9fa5]+/);
                    region = match ? match[0].replace('节点', '') : '其他';
                    break;
                }
            }
        }
        if (region === '其他') {
            region = extractMisubNodeRegion(tagName);
        }
        const groupName = regionGroupName(region);
        const icon = `${QURE_ICON_BASE}/${REGION_FLAG_ICONS[region] || 'common/WorldMap.svg'}`;
        if (!groups.has(groupName)) {
            groups.set(groupName, { name: groupName, icon, nodes: [], tags: [] });
        }
        groups.get(groupName).nodes.push({ tag: tagName });
        groups.get(groupName).tags.push(tagName);
    });
    EXTRA_TAG_DISPLAY_CONFIG.forEach((extra) => {
        realProxyNames.forEach((tagName) => {
            if (!extra.pattern.test(tagName)) {
                return;
            }
            if (!groups.has(extra.name)) {
                groups.set(extra.name, {
                    name: extra.name,
                    icon: `${QURE_ICON_BASE}/${extra.icon}`,
                    nodes: [],
                    tags: [],
                });
            }
            groups.get(extra.name).nodes.push({ tag: tagName });
            groups.get(extra.name).tags.push(tagName);
        });
    });
    const result = [];
    groups.forEach((group) => {
        result.push({
            name: group.name,
            icon: group.icon,
            tags: group.tags,
            nodes: group.nodes,
            count: group.nodes.length,
        });
    });
    const extraGroups = EXTRA_TAG_DISPLAY_CONFIG.map((entry) =>
        result.find((group) => group.name === entry.name)
    ).filter(Boolean);
    const regionGroups = result.filter(
        (group) =>
            !EXTRA_TAG_DISPLAY_CONFIG.some((entry) => entry.name === group.name) &&
            group.name !== OTHER_REGION_GROUP
    );
    const otherGroups = result.filter((group) => group.name === OTHER_REGION_GROUP);
    return extraGroups.concat(regionGroups, otherGroups);
}

function generateBuiltinRegionGroups(proxyNames, config) {
    if (config && config.createRegionGroups === false) {
        return { regionGroups: [], regionNames: [] };
    }
    const regions = groupNodeNamesByRegion(proxyNames, config);
    const regionGroups = [];
    const regionNames = [];
    regions.forEach((region) => {
        if (!Array.isArray(region.tags) || region.tags.length === 0) {
            return;
        }
        regionNames.push(region.name);
        regionGroups.push({
            name: region.name,
            type: 'url-test',
            icon: region.icon,
            proxies: region.tags,
            hidden: true,
            options: groupHealthOptions(),
        });
    });
    return { regionGroups, regionNames };
}

function createDnsProxyGroup(proxyNames) {
    if (proxyNames.length === 0) {
        return { name: DNS_PROXY_GROUP, type: 'select', proxies: ['REJECT'], hidden: true };
    }
    return { name: DNS_PROXY_GROUP, type: 'select', proxies: [AUTO_SELECT_GROUP], hidden: true };
}

function autoSelectGroup(proxyNames) {
    return {
        name: AUTO_SELECT_GROUP,
        type: 'url-test',
        proxies: proxyNames.length > 0 ? proxyNames.slice() : ['REJECT'],
        hidden: true,
        options: groupHealthOptions(),
    };
}

function directPolicyGroup() {
    return {
        name: DIRECT_SELECT_GROUP,
        type: 'select',
        proxies: ['DIRECT'],
        hidden: true,
        options: directHealthOptions(),
    };
}

function directWhitelistGroup() {
    return {
        name: DIRECT_WHITELIST_GROUP,
        type: 'select',
        proxies: ['DIRECT', 'REJECT', DEFAULT_SELECT_GROUP, MANUAL_SELECT_GROUP],
    };
}

function adBlockGroup() {
    return {
        name: '广告过滤',
        type: 'select',
        proxies: ['REJECT', 'DIRECT', DEFAULT_SELECT_GROUP, MANUAL_SELECT_GROUP],
    };
}

function rejectRulesGroup() {
    return {
        name: '隐私防护',
        type: 'select',
        proxies: ['REJECT', 'DIRECT', DEFAULT_SELECT_GROUP, MANUAL_SELECT_GROUP],
    };
}

function torPolicyGroups(regionNames) {
    const regionSet = new Set(regionNames);
    const preferredRegions = TOR_PREFERRED_REGION_GROUPS.filter((name) => regionSet.has(name));
    const otherRegions = regionNames.filter((name) => !preferredRegions.includes(name));
    return [
        {
            name: TOR_AUTO_GROUP,
            type: 'fallback',
            proxies: preferredRegions.concat([DEFAULT_SELECT_GROUP]),
            hidden: true,
            options: groupHealthOptions(),
        },
        {
            name: TOR_SELECT_GROUP,
            type: 'select',
            proxies: [TOR_AUTO_GROUP, MANUAL_SELECT_GROUP].concat(preferredRegions, otherRegions),
            noDirect: true,
        },
    ];
}

function applyTorManualOptions(groups) {
    const torGroup = groups.find((group) => group.name === TOR_SELECT_GROUP);
    if (!torGroup) {
        return groups;
    }
    const nodeGroups = [];
    groups.forEach((group) => {
        const name = group.name;
        if (!name || TOR_MANUAL_EXCLUDED_GROUPS.has(name)) {
            return;
        }
        if (name.endsWith('节点')) {
            nodeGroups.push(name);
        }
    });
    torGroup.proxies = [TOR_AUTO_GROUP, MANUAL_SELECT_GROUP].concat(nodeGroups, [DEFAULT_SELECT_GROUP]);
    return groups;
}

function serviceCandidates(regionNames, options) {
    const opts = options || {};
    const direct = Boolean(opts.direct);
    const relay = Boolean(opts.relay);
    const directFirst = Boolean(opts.directFirst);
    const autoGroup = opts.autoGroup || DEFAULT_SELECT_GROUP;
    const candidates = [];
    if (direct && directFirst) {
        candidates.push('DIRECT');
    }
    candidates.push(autoGroup, MANUAL_SELECT_GROUP);
    regionNames.forEach((name) => candidates.push(name));
    if (relay) {
        candidates.push(COMMON_NODES_GROUP);
    }
    if (direct && !directFirst) {
        candidates.push('DIRECT');
    }
    return Array.from(new Set(candidates));
}

function buildServiceGroup(name, regionNames, options) {
    const opts = options || {};
    const preferred = opts.preferred;
    const relay = Boolean(opts.relay);
    const direct = Boolean(opts.direct);
    const directFirst = Boolean(opts.directFirst);
    const autoGroup = opts.autoGroup;
    const dropAutoSelect = Boolean(opts.dropAutoSelect);
    const customAutoGroupName = opts.autoGroupName;
    const autoGroupTail = Array.isArray(opts.autoGroupTail) ? opts.autoGroupTail : [];
    const autoGroupOptions = opts.autoGroupOptions;
    const alwaysCreateAutoGroup = Boolean(opts.alwaysCreateAutoGroup);
    const preferredRegions = Array.from(
        new Set(
            (Array.isArray(preferred) ? preferred : preferred ? [preferred] : []).map(
                (region) => `${region}节点`
            )
        )
    ).filter((item) => regionNames.includes(item));
    const group = {
        name,
        type: 'select',
        proxies: serviceCandidates(regionNames, { direct, relay, directFirst, autoGroup }),
    };
    if (preferredRegions.length === 0 && !alwaysCreateAutoGroup) {
        return [group];
    }
    const autoGroupName = customAutoGroupName || `${name}自动`;
    const preferredGroup = autoGroup || DEFAULT_SELECT_GROUP;
    const parentProxies = dropAutoSelect
        ? group.proxies.filter((member) => member !== preferredGroup)
        : group.proxies;
    const autoGroupProxies = preferredRegions.concat([DEFAULT_SELECT_GROUP], autoGroupTail);
    return [
        {
            name: autoGroupName,
            type: 'fallback',
            proxies: Array.from(new Set(autoGroupProxies)),
            hidden: true,
            icon: resolveGroupIcon(name),
            options: Object.assign({}, groupHealthOptions(), autoGroupOptions || {}),
        },
        {
            ...group,
            proxies: [autoGroupName].concat(parentProxies),
        },
    ];
}

function mergedServiceGroups(regionNames, options) {
    const opts = options || {};
    const relay = Boolean(opts.relay);
    const full = Boolean(opts.full);
    const extended = opts.extended !== undefined ? Boolean(opts.extended) : full;
    const groups = [];
    const make = (name, extra) => {
        groups.push(...buildServiceGroup(name, regionNames, { relay, ...(extra || {}) }));
    };
    make('FCM', { direct: true, directFirst: true });
    if (full) {
        make(STEAM_SELECT_GROUP, {
            preferred: STEAM_PREFERRED_REGIONS,
            direct: true,
            dropAutoSelect: true,
            autoGroupName: STEAM_AUTO_GROUP,
            autoGroupTail: ['DIRECT'],
            autoGroupOptions: { 'empty-fallback': 'DIRECT' },
            alwaysCreateAutoGroup: true,
        });
    }
    groups.push(...torPolicyGroups(regionNames));
    make('YouTube');
    make('Google', { autoGroup: AI_AUTO_GROUP });
    make('DuckDuckGo', { autoGroup: AI_AUTO_GROUP });
    groups.push(...appleMicrosoftGroups(regionNames, { relay }));
    make('GitHub');
    make('Telegram', {
        preferred: ['新加坡', '台湾', '日本'],
        direct: true,
        dropAutoSelect: true,
    });
    if (extended) {
        make('Crypto', {
            preferred: ['美国', '新加坡', '日本', '瑞士', '英国', '德国'],
            dropAutoSelect: true,
        });
        make('PayPal', {
            preferred: ['美国', '新加坡', '日本'],
            dropAutoSelect: true,
        });
    }
    if (full) {
        make('Spotify', {
            preferred: ['美国', '新加坡', '日本', '英国', '德国'],
            direct: true,
            dropAutoSelect: true,
        });
    }
    make('TikTok', { preferred: '日本', dropAutoSelect: true });
    make('Twitter');
    make('Reddit');
    make('Meta');
    make('Line');
    make('Netflix', {
        preferred: ['美国', '日本', '新加坡', '台湾', '英国', '加拿大', '德国', '法国'],
        dropAutoSelect: true,
    });
    make('Emby', {
        preferred: ['香港', '台湾', '日本', '新加坡', '美国'],
        direct: true,
        dropAutoSelect: true,
    });
    make('PikPak', {
        preferred: ['日本', '新加坡', '台湾', '美国'],
        direct: true,
        dropAutoSelect: true,
    });
    if (extended) {
        make('Patreon', { preferred: '香港', dropAutoSelect: true });
        make('EHentai', {
            preferred: ['美国', '加拿大', '德国', '英国', '法国'],
            direct: true,
            dropAutoSelect: true,
        });
    }
    return groups;
}

function mediaSegmentGroups(regionNames) {
    const groups = [];
    Object.keys(MEDIA_FALLBACK_REGIONS).forEach((name) => {
        const preferred = MEDIA_FALLBACK_REGIONS[name];
        groups.push(
            ...buildServiceGroup(name, regionNames, {
                preferred,
                direct: true,
                dropAutoSelect: true,
            })
        );
    });
    return groups;
}

function appleMicrosoftGroups(regionNames, options) {
    const relay = Boolean(options && options.relay);
    return [].concat(
        buildServiceGroup('Apple', regionNames, { relay, direct: true, directFirst: true }),
        buildServiceGroup('Microsoft', regionNames, { relay, autoGroup: AI_AUTO_GROUP })
    );
}

function splitRegionGroups(regionGroups) {
    return {
        rateHomeGroups: regionGroups.filter((group) => RATE_HOME_GROUP_NAMES.includes(group.name)),
        geoRegionGroups: regionGroups.filter(
            (group) =>
                !RATE_HOME_GROUP_NAMES.includes(group.name) && group.name !== OTHER_REGION_GROUP
        ),
        otherRegionGroups: regionGroups.filter((group) => group.name === OTHER_REGION_GROUP),
    };
}

function legacyMediaGroup(regionNames) {
    return {
        name: '流媒体',
        type: 'select',
        proxies: [DEFAULT_SELECT_GROUP, MANUAL_SELECT_GROUP].concat(regionNames, ['DIRECT']),
    };
}

function aiPolicyGroups(regionNames, options) {
    const relay = Boolean(options && options.relay);
    const preferredRegions = AI_PREFERRED_REGION_GROUPS.filter((name) => regionNames.includes(name));
    const aiAutoCandidates = preferredRegions.concat([DEFAULT_SELECT_GROUP]);
    const relayCandidates = relay ? [CHAIN_PROXY_GROUP, COMMON_NODES_GROUP] : [];
    const candidates = [AI_AUTO_GROUP, MANUAL_SELECT_GROUP].concat(regionNames, relayCandidates);
    const aiCandidates = candidates.concat([DIRECT_SELECT_GROUP]);
    const deepseekCandidates = [DIRECT_SELECT_GROUP].concat(candidates);
    const groups = [
        {
            name: AI_AUTO_GROUP,
            type: 'fallback',
            proxies: aiAutoCandidates,
            hidden: true,
            ai: true,
            options: aiHealthOptions(),
        },
        {
            name: AI_SELECT_GROUP,
            type: 'select',
            proxies: aiCandidates.slice(),
            ai: true,
            options: aiHealthOptions(),
        },
    ];
    AI_SERVICE_RULES.forEach((service) => {
        groups.push({
            name: service.name,
            type: 'select',
            ai: true,
            proxies: service.id === 'deepseek' ? deepseekCandidates.slice() : aiCandidates.slice(),
            options: aiHealthOptions(),
        });
    });
    return groups;
}

function applyGroupConventions(groups, regionNames) {
    const regionSet = new Set(regionNames);
    return groups.map((group) => {
        if (
            group.type !== 'select' ||
            group.hidden ||
            group.ai === true ||
            group.noDirect === true
        ) {
            return group;
        }
        if (regionSet.has(group.name) || group.name === DIRECT_SELECT_GROUP) {
            return group;
        }
        const proxies = (group.proxies || []).slice();
        const defaultIndex = proxies.indexOf(DEFAULT_SELECT_GROUP);
        const anchorIndex = defaultIndex >= 0 ? defaultIndex : proxies.indexOf(AUTO_SELECT_GROUP);
        const manualIndex = proxies.indexOf(MANUAL_SELECT_GROUP);
        if (anchorIndex >= 0 && manualIndex >= 0 && manualIndex !== anchorIndex + 1) {
            proxies.splice(manualIndex, 1);
            proxies.splice(anchorIndex + 1, 0, MANUAL_SELECT_GROUP);
        }
        const firstRegion = proxies.findIndex((member) => regionSet.has(member));
        const regionIsDefault = firstRegion === 0;
        const searchFrom = regionIsDefault ? 1 : 0;
        const firstRegionAfter = proxies.findIndex(
            (member, index) => index >= searchFrom && regionSet.has(member)
        );
        if (proxies[0] !== 'DIRECT') {
            const existing = proxies.indexOf('DIRECT');
            const insertAt = firstRegionAfter >= 0 ? firstRegionAfter : proxies.length;
            if (existing < 0) {
                proxies.splice(insertAt, 0, 'DIRECT');
            } else if (existing > insertAt) {
                proxies.splice(existing, 1);
                proxies.splice(insertAt, 0, 'DIRECT');
            }
        }
        if (!regionIsDefault) {
            return { ...group, proxies };
        }
        return {
            ...group,
            type: 'fallback',
            options: group.options || groupHealthOptions(),
            proxies,
        };
    });
}

function appendFallbackTailRegions(groups, regionNames, memberKey) {
    const key = memberKey || 'proxies';
    const availableRegions = FALLBACK_TAIL_REGIONS.filter((name) => regionNames.includes(name));
    if (availableRegions.length === 0) {
        return groups;
    }
    return groups.map((group) => {
        if (!group || group.type !== 'fallback' || FALLBACK_TAIL_EXCLUDED_GROUPS.has(group.name)) {
            return group;
        }
        const members = group[key];
        if (!Array.isArray(members)) {
            return group;
        }
        const defaultIndex = members.indexOf(DEFAULT_SELECT_GROUP);
        const autoIndex = defaultIndex >= 0 ? defaultIndex : members.indexOf(AUTO_SELECT_GROUP);
        if (autoIndex < 0) {
            return group;
        }
        const additions = availableRegions.filter((name) => !members.includes(name));
        if (additions.length === 0) {
            return group;
        }
        const nextMembers = members.slice();
        nextMembers.splice(autoIndex, 0, ...additions);
        return { ...group, [key]: nextMembers };
    });
}

function moveAutoSelectToEnd(groups) {
    const index = groups.findIndex((group) => group.name === AUTO_SELECT_GROUP);
    if (index < 0 || index === groups.length - 1) {
        return groups;
    }
    const reordered = groups.slice();
    const autoGroup = reordered.splice(index, 1)[0];
    reordered.push(autoGroup);
    return reordered;
}

function buildRawPolicyGroups(preset, proxyNames, regionData) {
    const { regionGroups, regionNames } = regionData;
    const { rateHomeGroups, geoRegionGroups, otherRegionGroups } = splitRegionGroups(regionGroups);
    if (preset === 'RELAY') {
        return [
            {
                name: DEFAULT_RELAY_GROUP,
                type: 'select',
                proxies: [
                    CHAIN_PROXY_GROUP,
                    DEFAULT_SELECT_GROUP,
                    MANUAL_SELECT_GROUP,
                    COMMON_NODES_GROUP,
                ].concat(regionNames, [DIRECT_SELECT_GROUP, 'DIRECT']),
            },
            {
                name: DEFAULT_SELECT_GROUP,
                type: 'select',
                proxies: [AUTO_SELECT_GROUP, MANUAL_SELECT_GROUP].concat(regionNames, ['DIRECT']),
            },
            {
                name: CHAIN_PROXY_GROUP,
                type: 'select',
                proxies: [ENTRY_NODES_GROUP, DEFAULT_SELECT_GROUP, MANUAL_SELECT_GROUP, 'DIRECT'].concat(
                    proxyNames
                ),
            },
            {
                name: ENTRY_NODES_GROUP,
                type: 'select',
                proxies: [DEFAULT_SELECT_GROUP, MANUAL_SELECT_GROUP, 'DIRECT'].concat(proxyNames),
            },
            {
                name: COMMON_NODES_GROUP,
                type: 'select',
                proxies: [DEFAULT_SELECT_GROUP, MANUAL_SELECT_GROUP].concat(regionNames, ['DIRECT']),
            },
            autoSelectGroup(proxyNames),
            { name: MANUAL_SELECT_GROUP, type: 'select', proxies: proxyNames.slice() },
            directWhitelistGroup(),
            adBlockGroup(),
            rejectRulesGroup(),
            ...aiPolicyGroups(regionNames, { relay: true }),
            ...mergedServiceGroups(regionNames, { relay: true, extended: true }),
            legacyMediaGroup(regionNames),
            ...rateHomeGroups,
            directPolicyGroup(),
            ...geoRegionGroups,
            ...otherRegionGroups,
        ];
    }
    return [
        {
            name: DEFAULT_SELECT_GROUP,
            type: 'select',
            proxies: [AUTO_SELECT_GROUP, MANUAL_SELECT_GROUP].concat(regionNames, ['DIRECT']),
        },
        autoSelectGroup(proxyNames),
        { name: MANUAL_SELECT_GROUP, type: 'select', proxies: proxyNames.slice() },
        directWhitelistGroup(),
        adBlockGroup(),
        rejectRulesGroup(),
        ...aiPolicyGroups(regionNames),
        ...mergedServiceGroups(regionNames, { full: true }),
        ...mediaSegmentGroups(regionNames),
        ...rateHomeGroups,
        directPolicyGroup(),
        ...geoRegionGroups,
        ...otherRegionGroups,
    ];
}

function pruneProxyGroups(proxyGroups, proxyNames) {
    const validTargetNames = new Set(
        []
            .concat(proxyNames)
            .concat(proxyGroups.map((group) => group.name))
            .concat([
                DEFAULT_SELECT_GROUP,
                DEFAULT_RELAY_GROUP,
                AUTO_SELECT_GROUP,
                FALLBACK_GROUP,
                MANUAL_SELECT_GROUP,
                DNS_PROXY_GROUP,
            ])
            .concat(SPECIAL_OUTBOUND_NAMES)
    );
    return proxyGroups.map((group) => {
        if (!Array.isArray(group.proxies)) {
            return group;
        }
        const newProxies = group.proxies.filter((member) => {
            if (typeof member === 'string' && SPECIAL_OUTBOUND_SET.has(member)) {
                return true;
            }
            if (member === group.name) {
                return false;
            }
            if (member === DEFAULT_RELAY_GROUP) {
                return false;
            }
            if (
                typeof member === 'string' &&
                (member.startsWith('(?') || member.startsWith('^') || member.includes('.*'))
            ) {
                return true;
            }
            return validTargetNames.has(member);
        });
        const failClosed = group.ai === true || group.name === DNS_PROXY_GROUP;
        return {
            ...group,
            proxies: newProxies.length > 0 ? newProxies : [failClosed ? 'REJECT' : 'DIRECT'],
        };
    });
}

function useDirectPolicyGroupMember(proxyGroups) {
    return proxyGroups.map((group) => {
        if (!Array.isArray(group.proxies) || group.name === DIRECT_SELECT_GROUP) {
            return group;
        }
        const members = [];
        const seen = new Set();
        group.proxies.forEach((member) => {
            const target = member === 'DIRECT' ? DIRECT_SELECT_GROUP : member;
            if (!seen.has(target)) {
                seen.add(target);
                members.push(target);
            }
        });
        return { ...group, proxies: members };
    });
}

function flattenProxyGroupOptions(group) {
    const { options, ai, noDirect, ...rest } = group || {};
    const flattened = {
        ...rest,
        ...(options && typeof options === 'object' ? options : {}),
    };
    const icon = rest.icon || resolveGroupIcon(rest.name);
    if (icon) {
        flattened.icon = icon;
    }
    return flattened;
}

function buildBuiltinGroupPlan(preset, proxyNames, config) {
    const regionData = generateBuiltinRegionGroups(proxyNames, config);
    let groups = buildRawPolicyGroups(preset, proxyNames, regionData);
    groups = applyGroupConventions(groups, regionData.regionNames);
    groups = applyTorManualOptions(groups);
    groups = appendFallbackTailRegions(groups, regionData.regionNames);
    groups = moveAutoSelectToEnd(groups);
    groups = pruneProxyGroups(groups, proxyNames);
    groups = useDirectPolicyGroupMember(groups);
    groups = groups.map(flattenProxyGroupOptions);
    return groups;
}


const MISUB_BASE_MODES = new Set(['fill', 'replace', 'preserve']);
const MISUB_PROFILE_MODES = new Set(['fill', 'merge', 'replace', 'preserve']);
const MISUB_DNS_MODES = new Set(['fill', 'merge', 'replace', 'preserve']);
const MISUB_HOSTS_MODES = new Set(['fill', 'merge', 'replace', 'preserve']);

const MISUB_RULE_SET_FAKE_IP_FILTERS = Object.freeze([
    ['private', 'rule-set:private'],
    ['PRIVATE', 'rule-set:PRIVATE'],
    ['cn', 'rule-set:cn'],
    ['CN', 'rule-set:CN'],
    ['FCM', 'rule-set:FCM'],
]);

const MISUB_DIRECT_OR_REJECT_TARGETS = new Set([
    'DIRECT',
    'REJECT',
    'REJECT-DROP',
    'PASS',
    'COMPATIBLE',
    'ANY',
    '直连',
    '直连放行',
    '全球直连',
    '广告过滤',
    '广告拦截',
    '隐私防护',
]);

const HOST_MAX_ENTRIES = 512;
const HOST_MAX_KEY_LENGTH = 512;
const HOST_MAX_VALUES = 16;
const HOST_MAX_VALUE_LENGTH = 512;

function uniqueStringList(list) {
    const seen = new Set();
    const out = [];
    (Array.isArray(list) ? list : []).forEach((item) => {
        if (typeof item !== 'string') {
            return;
        }
        const text = item.trim();
        if (!text || seen.has(text)) {
            return;
        }
        seen.add(text);
        out.push(text);
    });
    return out;
}

function normalizeResolverList(value, fallback) {
    const rawList = Array.isArray(value) ? value : typeof value === 'string' ? [value] : [];
    const out = [];
    rawList.forEach((item) => {
        if (typeof item !== 'string') {
            return;
        }
        const text = item.trim();
        if (!text || text === 'system' || text === 'system://' || text.includes('#')) {
            return;
        }
        if (!out.includes(text)) {
            out.push(text);
        }
    });
    return out.length > 0 ? out : (Array.isArray(fallback) ? fallback.slice() : []);
}

function normalizeRawDnsList(value, fallback) {
    const list = uniqueStringList(value);
    return list.length > 0 ? list : (Array.isArray(fallback) ? fallback.slice() : []);
}

function withDnsProxySuffix(value, proxyGroup) {
    const raw = String(value || '').trim();
    if (!raw || raw === 'system') {
        return raw;
    }
    return `${raw}#${proxyGroup}`;
}

function toDirectDnsAddress(value) {
    const raw = String(value || '')
        .split('#')[0]
        .trim();
    return raw ? `${raw}#DIRECT` : '';
}

function isDirectOrRejectPolicyTarget(target) {
    const normalized = String(target || '').trim();
    if (!normalized) {
        return true;
    }
    if (MISUB_DIRECT_OR_REJECT_TARGETS.has(normalized)) {
        return true;
    }
    if (MISUB_DIRECT_OR_REJECT_TARGETS.has(normalized.toUpperCase())) {
        return true;
    }
    return /直连|广告|拦截|隐私|拒绝/.test(normalized);
}

function extractRuleSetTargetMap(rules) {
    const map = new Map();
    (Array.isArray(rules) ? rules : []).forEach((rule) => {
        if (typeof rule !== 'string') {
            return;
        }
        const parts = rule.split(',');
        if (String(parts[0] || '').trim().toUpperCase() !== 'RULE-SET') {
            return;
        }
        const providerName = String(parts[1] || '').trim();
        const target = String(parts[2] || '').trim();
        if (providerName && target && !map.has(providerName.toLowerCase())) {
            map.set(providerName.toLowerCase(), target);
        }
    });
    return map;
}

function buildMisubRuleSetDnsPolicy(params) {
    const { providers, rules, groupNames, foreignDns, enabled } = params;
    if (enabled === false || !isPlainObject(providers)) {
        return {};
    }
    const targetMap = extractRuleSetTargetMap(rules);
    if (targetMap.size === 0) {
        return {};
    }
    const foreign = normalizeResolverList(foreignDns, []);
    if (foreign.length === 0) {
        return {};
    }
    const groupSet = Array.isArray(groupNames)
        ? new Set(groupNames.filter(Boolean).map((name) => String(name)))
        : null;
    const policy = {};
    Object.keys(providers).forEach((tag) => {
        const definition = providers[tag];
        const behavior = String((definition && definition.behavior) || 'domain').toLowerCase();
        if (behavior !== 'domain') {
            return;
        }
        const target = targetMap.get(tag.toLowerCase());
        if (!target || isDirectOrRejectPolicyTarget(target)) {
            return;
        }
        if (groupSet && !groupSet.has(target)) {
            return;
        }
        policy[`rule-set:${tag}`] = foreign.map((dns) => `${dns}#${target}`);
    });
    return policy;
}

function buildMisubFakeIpFilter(providerNames, dnsConfig) {
    if (Array.isArray(dnsConfig.fakeIpFilter)) {
        return uniqueStringList(dnsConfig.fakeIpFilter);
    }
    const list = uniqueStringList(MISUB_DEFAULT_FAKE_IP_FILTER);
    if (dnsConfig.ruleSetFakeIpFilter !== false) {
        MISUB_RULE_SET_FAKE_IP_FILTERS.forEach(([tag, pattern]) => {
            if (providerNames.has(tag) && !list.includes(pattern)) {
                list.push(pattern);
            }
        });
    }
    uniqueStringList(dnsConfig.extraFakeIpFilter).forEach((pattern) => {
        if (!list.includes(pattern)) {
            list.push(pattern);
        }
    });
    return list;
}

function resolveMisubDnsProxyGroup(finalGroups, configured) {
    const explicit = String(configured || '').trim();
    if (explicit) {
        return explicit;
    }
    const groups = Array.isArray(finalGroups) ? finalGroups.filter(Boolean) : [];
    const names = groups.map((group) => group.name).filter(Boolean);
    if (names.includes(DNS_PROXY_GROUP)) {
        return DNS_PROXY_GROUP;
    }
    const namesAuto = names.find((name) => String(name).includes(AUTO_SELECT_GROUP));
    if (namesAuto) {
        return namesAuto;
    }
    const autoGroup = groups.find(
        (group) => group.type === 'url-test' || String(group.name || '').includes('自动')
    );
    if (autoGroup && autoGroup.name) {
        return autoGroup.name;
    }
    return names.length > 0 ? names[0] : 'DIRECT';
}

function buildMisubDnsConfig(params) {
    const { config, finalProviders, finalRules, finalGroups } = params;
    const root = isPlainObject(config.config) ? config.config : {};
    const dnsConfig = isPlainObject(root.dns) ? root.dns : {};
    const policyMode = String(dnsConfig.policyMode || 'clean').toLowerCase() === 'polluted'
        ? 'polluted'
        : 'clean';

    const domestic = normalizeResolverList(dnsConfig.domestic, MISUB_DEFAULT_DNS_DOMESTIC);
    const foreign = normalizeResolverList(dnsConfig.foreign, MISUB_DEFAULT_DNS_FOREIGN);
    const polluted = normalizeResolverList(dnsConfig.polluted, MISUB_DEFAULT_DNS_POLLUTED);
    const foreignEffective = policyMode === 'polluted' ? polluted : foreign;
    const defaultForeign = policyMode === 'polluted' ? MISUB_DEFAULT_DNS_POLLUTED : MISUB_DEFAULT_DNS_FOREIGN;

    const proxyGroup = resolveMisubDnsProxyGroup(finalGroups, dnsConfig.proxyGroup);
    const foreignProxy = foreignEffective.map((dns) => withDnsProxySuffix(dns, proxyGroup));
    const defaultForeignProxy = defaultForeign.map((dns) => withDnsProxySuffix(dns, proxyGroup));
    const nameserver = [];
    [...defaultForeignProxy, ...foreignProxy].forEach((dns) => {
        if (!nameserver.includes(dns)) {
            nameserver.push(dns);
        }
    });
    const domesticDirect = [];
    domestic.forEach((dns) => {
        const value = toDirectDnsAddress(dns);
        if (value && !domesticDirect.includes(value)) {
            domesticDirect.push(value);
        }
    });

    const providers = isPlainObject(finalProviders) ? finalProviders : {};
    const providerNames = new Set(Object.keys(providers));
    const groupNames = (Array.isArray(finalGroups) ? finalGroups : [])
        .map((group) => group && group.name)
        .filter(Boolean);
    const ruleSetPolicy = buildMisubRuleSetDnsPolicy({
        providers,
        rules: finalRules,
        groupNames,
        foreignDns: foreignEffective,
        enabled: dnsConfig.ruleSetPolicy !== false,
    });
    const extraPolicies = isPlainObject(dnsConfig.extraPolicies) ? dnsConfig.extraPolicies : {};
    const nameserverPolicy = {
        '*': 'system',
        'geosite:private': 'system',
        'geosite:cn': domesticDirect.slice(),
        'geosite:douyin': MISUB_DEFAULT_DNS_DOUYIN_NAMESERVERS.slice(),
        'geosite:geolocation-!cn': foreignProxy.slice(),
        ...ruleSetPolicy,
        ...cloneValue(extraPolicies),
    };

    const dns = {
        enable: true,
        ipv6: true,
        'use-hosts': true,
        'use-system-hosts': true,
        'cache-algorithm': String(dnsConfig.cacheAlgorithm || 'arc'),
        'enhanced-mode': String(dnsConfig.enhancedMode || 'fake-ip'),
        'fake-ip-range': String(dnsConfig.fakeIpRange || MISUB_DEFAULT_FAKE_IP_RANGE),
        'fake-ip-range6': String(dnsConfig.fakeIpRange6 || MISUB_DEFAULT_FAKE_IP_RANGE6),
    };
    const fakeIpFilterMode = String(dnsConfig.fakeIpFilterMode || '').toLowerCase();
    if (['blacklist', 'whitelist', 'rule'].includes(fakeIpFilterMode)) {
        dns['fake-ip-filter-mode'] = fakeIpFilterMode;
    }
    dns['fake-ip-filter'] = buildMisubFakeIpFilter(providerNames, dnsConfig);
    dns['default-nameserver'] = normalizeRawDnsList(
        dnsConfig.defaultNameserver,
        MISUB_DEFAULT_DNS_DEFAULT_NAMESERVER
    );
    dns['proxy-server-nameserver'] = normalizeRawDnsList(
        dnsConfig.proxyServerNameserver,
        MISUB_DEFAULT_DNS_PROXY_SERVER_NAMESERVER
    );
    dns.nameserver = nameserver;
    dns['nameserver-policy'] = nameserverPolicy;
    const proxyServerPolicy = isPlainObject(dnsConfig.proxyServerNameserverPolicy)
        ? dnsConfig.proxyServerNameserverPolicy
        : {};
    if (Object.keys(proxyServerPolicy).length > 0) {
        dns['proxy-server-nameserver-policy'] = cloneValue(proxyServerPolicy);
    }
    dns['direct-nameserver'] = domesticDirect.slice();
    dns['direct-nameserver-follow-policy'] = dnsConfig.directNameserverFollowPolicy !== false;
    dns['respect-rules'] = dnsConfig.respectRules !== false;

    if (isPlainObject(dnsConfig.overrides)) {
        Object.keys(dnsConfig.overrides).forEach((key) => {
            dns[key] = cloneValue(dnsConfig.overrides[key]);
        });
    }
    return dns;
}

function mergeMisubDnsConfig(existing, generated) {
    const merged = cloneValue(existing);
    Object.keys(generated).forEach((key) => {
        if (key === 'nameserver-policy' || key === 'proxy-server-nameserver-policy') {
            const existingPolicy = isPlainObject(merged[key]) ? merged[key] : {};
            const combined = {};
            Object.keys(generated[key] || {}).forEach((policyKey) => {
                combined[policyKey] = cloneValue(generated[key][policyKey]);
            });
            Object.keys(existingPolicy).forEach((policyKey) => {
                combined[policyKey] = cloneValue(existingPolicy[policyKey]);
            });
            merged[key] = combined;
            return;
        }
        if (key === 'fake-ip-filter' && Array.isArray(merged[key])) {
            const list = uniqueStringList(merged[key]);
            (generated[key] || []).forEach((pattern) => {
                if (!list.includes(pattern)) {
                    list.push(pattern);
                }
            });
            merged[key] = list;
            return;
        }
        if (merged[key] === undefined) {
            merged[key] = cloneValue(generated[key]);
        }
    });
    return merged;
}

function sanitizeHostValues(value) {
    const rawList = Array.isArray(value) ? value : [value];
    const out = [];
    for (const item of rawList) {
        if (typeof item !== 'string' && typeof item !== 'number') {
            continue;
        }
        const normalized = String(item).trim();
        if (
            normalized.length === 0 ||
            normalized.length > HOST_MAX_VALUE_LENGTH ||
            /[\u0000-\u001f]/.test(normalized)
        ) {
            continue;
        }
        if (!out.includes(normalized)) {
            out.push(normalized);
        }
        if (out.length >= HOST_MAX_VALUES) {
            break;
        }
    }
    if (out.length === 0) {
        return null;
    }
    if (Array.isArray(value)) {
        return out;
    }
    return out.length === 1 ? out[0] : out;
}

function mergeMisubHostsConfigs(sources) {
    const out = {};
    const seen = new Set();
    const list = (Array.isArray(sources) ? sources : [])
        .flat()
        .filter((item) => isPlainObject(item));
    for (const source of list) {
        for (const [rawKey, rawValue] of Object.entries(source)) {
            if (Object.keys(out).length >= HOST_MAX_ENTRIES) {
                return out;
            }
            const key = String(rawKey || '').trim();
            if (
                key.length === 0 ||
                key.length > HOST_MAX_KEY_LENGTH ||
                /[\s\u0000-\u001f]/.test(key)
            ) {
                continue;
            }
            const lowerKey = key.toLowerCase();
            if (seen.has(lowerKey)) {
                continue;
            }
            const value = sanitizeHostValues(rawValue);
            if (value === null) {
                continue;
            }
            seen.add(lowerKey);
            out[key] = value;
        }
    }
    return out;
}

function buildMisubHostsConfig(params) {
    const { config, existingHosts } = params;
    const root = isPlainObject(config.config) ? config.config : {};
    const hostsConfig = isPlainObject(root.hosts) ? root.hosts : {};
    const customHosts = isPlainObject(hostsConfig.customHosts) ? hostsConfig.customHosts : {};
    const staticHosts =
        hostsConfig.includeStaticHosts !== false
            ? isPlainObject(hostsConfig.staticHosts)
                ? hostsConfig.staticHosts
                : MISUB_DEFAULT_STATIC_HOSTS
            : null;
    return mergeMisubHostsConfigs([customHosts, existingHosts, staticHosts]);
}

function normalizeMisubConfigMode(value, fallback, allowed) {
    const mode = String(value || fallback || '').toLowerCase();
    const valid = allowed instanceof Set ? allowed : MISUB_DNS_MODES;
    return valid.has(mode) ? mode : fallback;
}

function ensureMisubDnsExitGroup(result, report) {
    const dns = result && result.dns;
    if (!dns || typeof dns !== 'object') {
        return false;
    }
    let serialized = '';
    try {
        serialized = JSON.stringify(dns);
    } catch (e) {
        return false;
    }
    if (!serialized.includes(`#${DNS_PROXY_GROUP}`)) {
        return false;
    }
    const groups = Array.isArray(result['proxy-groups']) ? result['proxy-groups'] : [];
    if (groups.some((group) => group && group.name === DNS_PROXY_GROUP)) {
        return false;
    }
    const hasAutoSelect = groups.some((group) => group && group.name === AUTO_SELECT_GROUP);
    const group = {
        name: DNS_PROXY_GROUP,
        type: 'select',
        proxies: [hasAutoSelect ? AUTO_SELECT_GROUP : 'DIRECT'],
        hidden: true,
    };
    const icon = resolveGroupIcon(DNS_PROXY_GROUP);
    if (icon) {
        group.icon = icon;
    }
    result['proxy-groups'] = groups.concat([group]);
    if (report && Array.isArray(report.createdGroups)) {
        report.createdGroups.push(DNS_PROXY_GROUP);
    }
    return true;
}

function applyMisubRuntimeConfig(result, config, context, report) {
    const root = isPlainObject(config.config) ? config.config : {};
    const actions = {
        base: 'disabled',
        profile: 'disabled',
        dns: 'disabled',
        hosts: 'disabled',
        baseKeys: [],
        profileKeys: [],
        dnsProxyGroup: null,
    };

    const baseConfig = isPlainObject(root.base) ? root.base : {};
    if (baseConfig.enabled !== false) {
        const mode = normalizeMisubConfigMode(baseConfig.mode, 'fill', MISUB_BASE_MODES);
        if (mode !== 'preserve') {
            const values = isPlainObject(baseConfig.values) ? baseConfig.values : {};
            Object.keys(values).forEach((key) => {
                if (mode === 'replace' || result[key] === undefined) {
                    result[key] = cloneValue(values[key]);
                    actions.baseKeys.push(key);
                }
            });
            actions.base = mode;
        } else {
            actions.base = 'preserve';
        }
    }

    const profileConfig = isPlainObject(root.profile) ? root.profile : {};
    if (profileConfig.enabled !== false) {
        const mode = normalizeMisubConfigMode(profileConfig.mode, 'fill', MISUB_PROFILE_MODES);
        if (mode !== 'preserve') {
            const values = isPlainObject(profileConfig.values) ? profileConfig.values : {};
            if (mode === 'replace' || result.profile === undefined || result.profile === null) {
                result.profile = cloneValue(values);
                actions.profileKeys.push('profile');
            } else if (isPlainObject(result.profile) && mode === 'merge') {
                const merged = cloneValue(result.profile);
                Object.keys(values).forEach((key) => {
                    if (merged[key] === undefined) {
                        merged[key] = cloneValue(values[key]);
                    }
                });
                result.profile = merged;
                actions.profileKeys.push('profile');
            }
            actions.profile = mode;
        } else {
            actions.profile = 'preserve';
        }
    }

    const dnsConfig = isPlainObject(root.dns) ? root.dns : {};
    if (dnsConfig.enabled !== false) {
        const mode = normalizeMisubConfigMode(dnsConfig.mode, 'fill', MISUB_DNS_MODES);
        const hasExistingDns =
            isPlainObject(result.dns) && Object.keys(result.dns).length > 0;
        if (mode === 'preserve') {
            actions.dns = 'preserve';
        } else if (mode === 'fill' && hasExistingDns) {
            actions.dns = 'preserve-existing';
        } else {
            const generated = buildMisubDnsConfig({
                config,
                finalProviders: context.finalProviders,
                finalRules: context.finalRules,
                finalGroups: context.finalGroups,
            });
            actions.dnsProxyGroup = resolveMisubDnsProxyGroup(
                context.finalGroups,
                dnsConfig.proxyGroup
            );
            if (mode === 'merge' && hasExistingDns) {
                result.dns = mergeMisubDnsConfig(result.dns, generated);
                actions.dns = 'merged';
            } else {
                result.dns = generated;
                actions.dns = mode;
            }
        }
    }

    const hostsConfig = isPlainObject(root.hosts) ? root.hosts : {};
    if (hostsConfig.enabled !== false) {
        const mode = normalizeMisubConfigMode(hostsConfig.mode, 'fill', MISUB_HOSTS_MODES);
        const hasExistingHosts =
            isPlainObject(result.hosts) && Object.keys(result.hosts).length > 0;
        if (mode === 'preserve') {
            actions.hosts = 'preserve';
        } else if (mode === 'fill' && hasExistingHosts) {
            actions.hosts = 'preserve-existing';
        } else if (mode === 'merge' || mode === 'replace' || !hasExistingHosts) {
            const generated = buildMisubHostsConfig({
                config,
                existingHosts: mode === 'replace' ? null : result.hosts,
            });
            if (Object.keys(generated).length > 0 || mode === 'replace') {
                result.hosts = generated;
            }
            actions.hosts = mode === 'merge' && hasExistingHosts ? 'merged' : mode;
        } else {
            actions.hosts = 'preserve-existing';
        }
    }

    ensureMisubDnsExitGroup(result, report);

    return actions;
}


const SUPPORTED_RULE_TYPES = new Set([
    'DOMAIN',
    'DOMAIN-SUFFIX',
    'DOMAIN-KEYWORD',
    'DOMAIN-REGEX',
    'DOMAIN-WILDCARD',
    'IP-CIDR',
    'IP-CIDR6',
    'IP-SUFFIX',
    'GEOIP',
    'GEOSITE',
    'IP-ASN',
    'RULE-SET',
    'PROCESS-NAME',
    'PROCESS-PATH',
    'PROCESS-NAME-REGEX',
    'PROCESS-PATH-REGEX',
    'NETWORK',
    'DST-PORT',
    'SRC-PORT',
    'IN-PORT',
    'IN-TYPE',
    'IN-USER',
    'IN-NAME',
    'UID',
    'AND',
    'OR',
    'NOT',
    'MATCH',
    'FINAL',
    'SRC-IP-CIDR',
    'SRC-GEOIP',
    'SRC-IP-ASN',
    'DSCP',
    'SUB-RULE',
]);

function parseRuleForProcessing(line) {
    const text = String(line || '').trim();
    if (!text) {
        return { valid: false, reason: 'empty rule' };
    }
    const fields = splitTopLevel(text);
    const type = (fields[0] || '').trim().toUpperCase();
    if (!type) {
        return { valid: false, reason: 'empty rule type' };
    }
    if (type === 'MATCH' || type === 'FINAL') {
        const target = (fields[1] || '').trim();
        return {
            valid: Boolean(target),
            type: 'MATCH',
            originalType: type,
            value: '',
            target,
            targetIndex: 1,
            fields,
            extras: fields.slice(2).map((part) => part.trim()),
            reason: target ? null : 'MATCH rule missing target',
        };
    }
    if (type === 'AND' || type === 'OR' || type === 'NOT') {
        if (fields.length < 3) {
            return { valid: false, type, reason: 'logical rule missing target' };
        }
        const targetIndex = fields.length - 1;
        const target = (fields[targetIndex] || '').trim();
        const payload = fields.slice(1, targetIndex).join(',');
        const valid = Boolean(target) && hasBalancedParens(payload);
        return {
            valid,
            type,
            value: payload.trim(),
            target,
            targetIndex,
            fields,
            extras: [],
            reason: valid ? null : 'invalid logical rule syntax',
        };
    }
    if (fields.length < 3) {
        return { valid: false, type, reason: 'rule missing value or target' };
    }
    const value = (fields[1] || '').trim();
    const target = (fields[2] || '').trim();
    const extras = fields.slice(3).map((part) => part.trim());
    return {
        valid: Boolean(value && target),
        type,
        value,
        target,
        targetIndex: 2,
        fields,
        extras,
        reason: value && target ? null : 'rule missing value or target',
    };
}

function replaceTargetInLine(parsed, newTarget) {
    if (parsed.type === 'MATCH') {
        return `MATCH,${newTarget}`;
    }
    const fields = parsed.fields.slice();
    fields[parsed.targetIndex] = newTarget;
    return fields.join(',');
}

function replaceRuleSetProviderInLine(parsed, newProvider) {
    const fields = parsed.fields.slice();
    fields[1] = newProvider;
    return fields.join(',');
}

function resolveRemoteSourceUrl(source, key, config) {
    const raw = source ? source[key] : null;
    if (!raw) {
        return null;
    }
    if (!raw.includes('{publicBaseUrl}')) {
        return raw;
    }
    const rp = config.ruleProviders || {};
    const base = String(rp.misubBaseUrl || '').replace(/\/+$/, '');
    if (!base) {
        return source[`${key}Fallback`] || null;
    }
    let resolved = raw.split('{publicBaseUrl}').join(base);
    if (resolved.includes('{torIpRulesToken}')) {
        const token = String(rp.torIpRulesToken || '');
        if (!token) {
            return source[`${key}Fallback`] || null;
        }
        resolved = resolved.split('{torIpRulesToken}').join(encodeURIComponent(token));
    }
    return resolved;
}

function buildSourceProviderDefinition(tag, config) {
    const rp = config.ruleProviders || {};
    const source = RULE_PROVIDER_SOURCES[tag];
    if (!source) {
        return null;
    }
    const pathPrefix = rp.pathPrefix !== undefined ? String(rp.pathPrefix) : './ruleset/';
    const interval =
        rp.intervalOverrides && rp.intervalOverrides[tag] !== undefined
            ? Number(rp.intervalOverrides[tag])
            : Number(rp.interval !== undefined ? rp.interval : 86400);
    const overrideUrl = rp.urlOverrides && rp.urlOverrides[tag];
    let url;
    let behavior;
    let format;

    if (tag === 'TOR_IP' && !overrideUrl && rp.torIpMode === 'misub') {
        const base = String(rp.misubBaseUrl || '').replace(/\/+$/, '');
        const token = String(rp.torIpRulesToken || '');
        if (base && token) {
            url = `${base}/api/tor/ip-rules/clash?token=${encodeURIComponent(token)}`;
            behavior = 'ipcidr';
            format = undefined;
            return {
                type: 'http',
                behavior,
                url: pinRemoteRuleUrl(url, { mirror: rp.mirrorGithubUrls !== false }),
                path: `${pathPrefix}${tag}.yaml`,
                interval,
            };
        }
    }

    if (overrideUrl) {
        url = String(overrideUrl);
        const parsed = parseHttpUrl(url);
        const pathname = parsed ? parsed.pathname : url;
        const isMrs = /\.mrs$/i.test(pathname);
        if (isMrs) {
            behavior =
                source.clashMihomoBehavior ||
                source.clashBehavior ||
                (/\/geoip\//i.test(pathname) ? 'ipcidr' : 'domain');
            format = 'mrs';
        } else {
            behavior = source.clashBehavior || source.clashMihomoBehavior || 'classical';
            format = source.clashFormat;
        }
    } else {
        const useMihomoBinary =
            rp.useMihomoMrs !== false && Boolean(source.clashMihomo || source.clashMihomoFallback);
        const rawUrl = useMihomoBinary
            ? resolveRemoteSourceUrl(source, 'clashMihomo', config)
            : resolveRemoteSourceUrl(source, 'clash', config);
        if (!rawUrl) {
            return null;
        }
        url = rawUrl;
        behavior = useMihomoBinary
            ? source.clashMihomoBehavior || 'domain'
            : source.clashBehavior || 'classical';
        format = useMihomoBinary
            ? source.clashMihomoFormat || (/\.mrs(\?|$)/i.test(url) ? 'mrs' : undefined)
            : source.clashFormat;
    }

    const pinnedUrl = pinRemoteRuleUrl(url, { mirror: rp.mirrorGithubUrls !== false });
    const def = {
        type: 'http',
        behavior,
        ...(format ? { format } : {}),
        url: pinnedUrl,
        path: source.path || `${pathPrefix}${tag}.${format === 'mrs' ? 'mrs' : 'yaml'}`,
        interval,
    };
    return def;
}

function applyTemplateProviderOverrides(def, tag, config) {
    const rp = config.ruleProviders || {};
    const out = { ...def };
    if (rp.urlOverrides && rp.urlOverrides[tag]) {
        out.url = pinRemoteRuleUrl(String(rp.urlOverrides[tag]), {
            mirror: rp.mirrorGithubUrls !== false,
        });
    }
    if (rp.intervalOverrides && rp.intervalOverrides[tag] !== undefined) {
        out.interval = Number(rp.intervalOverrides[tag]);
    } else if (out.interval === undefined) {
        out.interval = Number(rp.interval !== undefined ? rp.interval : 86400);
    }
    return out;
}

function providerCoreEqual(existing, def) {
    if (!existing || !def) {
        return false;
    }
    return (
        String(existing.type || '') === String(def.type || '') &&
        String(existing.behavior || '') === String(def.behavior || '') &&
        String(existing.format || '') === String(def.format || '') &&
        String(existing.url || '') === String(def.url || '')
    );
}

function buildRenamedProviderPath(def, newTag, config) {
    const rp = config.ruleProviders || {};
    const pathPrefix = rp.pathPrefix !== undefined ? String(rp.pathPrefix) : './ruleset/';
    const match = String(def.path || '').match(/\.([a-zA-Z0-9]+)$/);
    const ext = match ? match[1] : def.format === 'mrs' ? 'mrs' : 'yaml';
    return `${pathPrefix}${newTag}.${ext}`;
}

function resolveProviderPlan(entries, config, existingProviders, templateProviders, report) {
    const rp = config.ruleProviders || {};
    const referencedTags = [];
    const seenTags = new Set();
    entries.forEach((entry) => {
        if (entry.parsed && entry.parsed.type === 'RULE-SET') {
            const tag = entry.parsed.value;
            if (tag && !seenTags.has(tag)) {
                seenTags.add(tag);
                referencedTags.push(tag);
            }
        }
    });
    const tagMap = {};
    const defsToAdd = {};
    const unresolvedTags = new Set();
    const conflictPolicy = String(rp.providerConflict || 'keep-user').toLowerCase();

    referencedTags.forEach((tag) => {
        const existing = existingProviders[tag];
        let def;
        if (templateProviders && templateProviders[tag]) {
            def = applyTemplateProviderOverrides(templateProviders[tag], tag, config);
        } else {
            def = buildSourceProviderDefinition(tag, config);
        }
        if (!def) {
            tagMap[tag] = tag;
            if (existing) {
                report.reusedProviders.push(tag);
            } else {
                unresolvedTags.add(tag);
                report.errors.push(`缺少 rule-provider 定义: ${tag}`);
            }
            return;
        }
        if (existing) {
            if (providerCoreEqual(existing, def)) {
                tagMap[tag] = tag;
                report.reusedProviders.push(tag);
                return;
            }
            if (conflictPolicy === 'error') {
                throw new Error(
                    `[MiSub Rules] rule-provider 冲突: ${tag}（已有 ${existing.url}，MiSub ${def.url}）`
                );
            }
            if (conflictPolicy === 'rename-misub') {
                let newTag = `MISUB_${tag}`;
                let index = 2;
                let reusedRenamed = false;
                while (true) {
                    if (Object.prototype.hasOwnProperty.call(existingProviders, newTag)) {
                        if (providerCoreEqual(existingProviders[newTag], def)) {
                            reusedRenamed = true;
                            break;
                        }
                        newTag = `MISUB_${tag}_${index}`;
                        index += 1;
                        continue;
                    }
                    if (Object.prototype.hasOwnProperty.call(defsToAdd, newTag)) {
                        newTag = `MISUB_${tag}_${index}`;
                        index += 1;
                        continue;
                    }
                    break;
                }
                tagMap[tag] = newTag;
                if (reusedRenamed) {
                    report.reusedProviders.push(newTag);
                } else {
                    defsToAdd[newTag] = {
                        ...def,
                        path: buildRenamedProviderPath(def, newTag, config),
                    };
                    report.providerConflicts.push({
                        tag,
                        action: 'rename-misub',
                        newTag,
                        existingUrl: existing.url,
                        misubUrl: def.url,
                    });
                    report.warnings.push(
                        `rule-provider ${tag} 已存在且定义不同，已改名为 ${newTag} 并改写规则引用`
                    );
                }
                return;
            }
            tagMap[tag] = tag;
            report.providerConflicts.push({
                tag,
                action: 'keep-user',
                existingUrl: existing.url,
                misubUrl: def.url,
            });
            report.warnings.push(
                `rule-provider ${tag} 已存在且定义不同，按 keep-user 保留用户原有定义`
            );
            return;
        }
        tagMap[tag] = tag;
        defsToAdd[tag] = def;
    });

    return { tagMap, defsToAdd, unresolvedTags, referencedTags };
}

function rewriteProviderTags(entries, tagMap) {
    entries.forEach((entry) => {
        if (!entry.parsed || entry.parsed.type !== 'RULE-SET') {
            return;
        }
        const tag = entry.parsed.value;
        const mapped = tagMap[tag];
        if (mapped && mapped !== tag) {
            entry.line = replaceRuleSetProviderInLine(entry.parsed, mapped);
            entry.parsed.fields[1] = mapped;
            entry.parsed.value = mapped;
        }
        entry.providerTag = entry.parsed.value;
    });
}

function isCategoryEnabled(category, config) {
    if (!category) {
        return true;
    }
    return !(config.categories && config.categories[category] === false);
}

function isServiceEnabled(serviceId, target, config) {
    const services = config.services || {};
    if (serviceId && services[serviceId] === false) {
        return false;
    }
    if (target && services[target] === false) {
        return false;
    }
    return true;
}

function mapTargetName(target, config) {
    const map = config.groupMap || {};
    if (Object.prototype.hasOwnProperty.call(map, target) && map[target]) {
        return String(map[target]);
    }
    return target;
}

function buildBuiltinRawEntries(preset, config, report) {
    const mainGroup = preset === 'RELAY' ? DEFAULT_RELAY_GROUP : DEFAULT_SELECT_GROUP;
    const entries = [];
    const addLines = (lines, meta) => {
        (lines || []).forEach((line) => {
            report.originalRules += 1;
            const original = String(line || '').trim();
            if (!original) {
                return;
            }
            let converted = original;
            if (original.includes('@MAIN@')) {
                converted = converted.split('@MAIN@').join(mainGroup);
            }
            const fields = splitTopLevel(converted);
            const type = (fields[0] || '').trim().toUpperCase();
            if (type === 'PACKAGE-NAME') {
                fields[0] = 'PROCESS-NAME';
                converted = fields.join(',');
            }
            if (converted !== original) {
                report.convertedRules += 1;
            }
            entries.push({
                line: converted,
                category: meta.category,
                service: meta.service || null,
                source: meta.source || 'MiSub builtin-rules-provider.js',
                originalTarget: null,
            });
        });
    };

    addLines(MISUB_RULE_SECTIONS.directWhitelist.lines, {
        category: 'directWhitelist',
        source: MISUB_RULE_SECTIONS.directWhitelist.source,
    });
    addLines(MISUB_RULE_SECTIONS.adblock.lines, {
        category: 'adblock',
        source: MISUB_RULE_SECTIONS.adblock.source,
    });
    addLines(MISUB_RULE_SECTIONS.privacy.lines, {
        category: 'privacy',
        source: MISUB_RULE_SECTIONS.privacy.source,
    });
    addLines(MISUB_RULE_SECTIONS.prefix.lines, {
        category: 'prefix',
        source: MISUB_RULE_SECTIONS.prefix.source,
    });
    addLines(MISUB_RULE_SECTIONS.wechat.lines, {
        category: 'wechat',
        source: MISUB_RULE_SECTIONS.wechat.source,
    });
    addLines(MISUB_RULE_SECTIONS.tor.lines, {
        category: 'tor',
        source: MISUB_RULE_SECTIONS.tor.source,
    });
    addLines(MISUB_RULE_SECTIONS.direct.lines, {
        category: 'direct',
        source: MISUB_RULE_SECTIONS.direct.source,
    });

    AI_SERVICE_RULES.forEach((service) => {
        addLines(
            service.domains.map((domain) => `DOMAIN-SUFFIX,${domain},${service.name}`),
            { category: 'ai', service: service.name, source: 'AI_SERVICE_RULES' }
        );
    });
    addLines(
        AI_EXTRA_DOMAIN_SUFFIXES.map((domain) => `DOMAIN-SUFFIX,${domain},${AI_SELECT_GROUP}`),
        { category: 'ai', service: 'AI', source: 'AI_EXTRA_DOMAIN_SUFFIXES' }
    );
    addLines(['RULE-SET,OPENAI,OpenAI'], {
        category: 'ai',
        service: 'OpenAI',
        source: 'RULE_SETS.FULL/RELAY',
    });

    SERVICE_RULE_DEFS.forEach((def) => {
        if (!def.presets.includes(preset)) {
            return;
        }
        addLines(def.rules, {
            category: 'services',
            service: def.id,
            source: def.source,
        });
    });

    addLines(MISUB_RULE_SECTIONS.geoipCn.lines, {
        category: 'geoipCn',
        source: MISUB_RULE_SECTIONS.geoipCn.source,
    });

    SERVICE_IP_ORDER.forEach((serviceId) => {
        const def = SERVICE_RULE_DEFS.find((item) => item.id === serviceId);
        if (!def || !def.presets.includes(preset) || !def.ipRules) {
            return;
        }
        addLines(def.ipRules, {
            category: 'serviceIp',
            service: def.id,
            source: def.ipSource || def.source,
        });
    });

    addLines([`MATCH,${mainGroup}`], {
        category: 'final',
        source: 'RULE_SETS.FULL/RELAY',
    });

    return entries;
}

function processEntries(rawEntries, config, report) {
    const result = [];
    rawEntries.forEach((raw) => {
        const parsed = parseRuleForProcessing(raw.line);
        if (!parsed.valid) {
            report.invalidRules.push({
                rule: raw.line,
                reason: parsed.reason || 'invalid rule syntax',
                source: raw.source,
            });
            return;
        }
        if (!SUPPORTED_RULE_TYPES.has(parsed.type)) {
            report.invalidRules.push({
                rule: raw.line,
                reason: `unsupported rule type: ${parsed.type}`,
                source: raw.source,
            });
            return;
        }
        if (!isCategoryEnabled(raw.category, config)) {
            report.skippedByCategory += 1;
            return;
        }
        if (!isServiceEnabled(raw.service, parsed.target, config)) {
            report.skippedByService += 1;
            return;
        }
        const mappedTarget = mapTargetName(parsed.target, config);
        if (config.groups && (config.groups[parsed.target] === false || config.groups[mappedTarget] === false)) {
            report.skippedByGroup += 1;
            return;
        }
        const entry = {
            line: raw.line,
            category: raw.category,
            service: raw.service || null,
            source: raw.source,
            parsed,
            originalTarget: parsed.target,
            target: mappedTarget,
            injected: Boolean(raw.injected),
        };
        if (mappedTarget !== parsed.target) {
            entry.line = replaceTargetInLine(parsed, mappedTarget);
            parsed.fields[parsed.targetIndex] = mappedTarget;
            parsed.target = mappedTarget;
        }
        result.push(entry);
    });
    return result;
}

function buildCustomEntries(config, position, report) {
    const out = [];
    const custom = config.customRules || {};
    if (custom.enabled === false || !isCategoryEnabled('custom', config)) {
        return out;
    }
    const rules = position === 'before' ? custom.before : custom.after;
    (Array.isArray(rules) ? rules : []).forEach((item) => {
        const raw = typeof item === 'string' ? item : item && item.enabled !== false ? item.rule : '';
        report.customRulesCount += 1;
        const line = String(raw || '').trim();
        if (!line) {
            return;
        }
        const parsed = parseRuleForProcessing(line);
        if (!parsed.valid) {
            report.invalidRules.push({
                rule: line,
                reason: parsed.reason || 'invalid custom rule syntax',
                source: `customRules.${position}`,
            });
            return;
        }
        if (!SUPPORTED_RULE_TYPES.has(parsed.type)) {
            report.invalidRules.push({
                rule: line,
                reason: `unsupported rule type: ${parsed.type}`,
                source: `customRules.${position}`,
            });
            return;
        }
        const mappedTarget = mapTargetName(parsed.target, config);
        if (config.groups && (config.groups[parsed.target] === false || config.groups[mappedTarget] === false)) {
            report.skippedByGroup += 1;
            return;
        }
        const entry = {
            line,
            category: 'custom',
            service: null,
            source: `customRules.${position}`,
            parsed,
            originalTarget: parsed.target,
            target: mappedTarget,
            isCustom: true,
        };
        if (mappedTarget !== parsed.target) {
            entry.line = replaceTargetInLine(parsed, mappedTarget);
            parsed.fields[parsed.targetIndex] = mappedTarget;
            parsed.target = mappedTarget;
        }
        out.push(entry);
    });
    return out;
}

function filterProviderReadyEntries(entries, providerSet, report) {
    const kept = [];
    entries.forEach((entry) => {
        if (entry.parsed.type === 'RULE-SET' && !providerSet.has(entry.parsed.value)) {
            report.invalidRules.push({
                rule: entry.line,
                reason: `rule-provider not found: ${entry.parsed.value}`,
                source: entry.source,
            });
            return;
        }
        kept.push(entry);
    });
    return kept;
}

function validateEntryTargets(entries, validTargets, report) {
    const kept = [];
    entries.forEach((entry) => {
        if (!validTargets.has(entry.target)) {
            report.invalidRules.push({
                rule: entry.line,
                reason: `target group/proxy not found: ${entry.target}`,
                source: entry.source,
            });
            return;
        }
        kept.push(entry);
    });
    return kept;
}

function materializeGroups(params) {
    const { planGroups, entries, config, existingGroups, proxyNames, preset, report } = params;
    const planMap = new Map();
    planGroups.forEach((group) => {
        if (!planMap.has(group.name)) {
            planMap.set(group.name, group);
        }
    });
    const existingNames = new Set(existingGroups.map((g) => g && g.name).filter(Boolean));
    const proxySet = new Set(proxyNames);
    const builtinSet = new Set(SPECIAL_OUTBOUND_NAMES);
    const groupMap = config.groupMap || {};
    const resolveName = (name) => {
        if (Object.prototype.hasOwnProperty.call(groupMap, name) && groupMap[name]) {
            return String(groupMap[name]);
        }
        return name;
    };
    const missingPolicy = String(config.missingGroupPolicy || 'create').toLowerCase();
    const isSatisfied = (target) =>
        builtinSet.has(target) || proxySet.has(target) || existingNames.has(target);
    const plannedFinal = new Map();
    const planFinalBySource = new Map();
    const queue = [];

    const enqueueForTarget = (orig, finalTarget) => {
        if (isSatisfied(finalTarget)) {
            return;
        }
        if (plannedFinal.has(finalTarget)) {
            return;
        }
        const def = planMap.get(orig) || planMap.get(finalTarget);
        if (!def) {
            return;
        }
        if (planFinalBySource.has(def.name)) {
            return;
        }
        plannedFinal.set(finalTarget, { sourceName: def.name, def });
        planFinalBySource.set(def.name, finalTarget);
        queue.push({ finalName: finalTarget, sourceName: def.name, def });
    };

    const missingBeforeCreate = [];
    entries.forEach((entry) => {
        if (!isSatisfied(entry.target) && !missingBeforeCreate.includes(entry.target)) {
            missingBeforeCreate.push(entry.target);
        }
    });
    if (missingPolicy === 'error' && missingBeforeCreate.length > 0) {
        throw new Error(`[MiSub Rules] 目标策略组不存在: ${missingBeforeCreate.join(', ')}`);
    }

    if (missingPolicy !== 'skip') {
        entries.forEach((entry) => enqueueForTarget(entry.originalTarget || entry.target, entry.target));
        if (preset !== 'FULL' && preset !== 'RELAY' && config.templateCreateAllGroups !== false) {
            planGroups.forEach((group) => {
                enqueueForTarget(group.name, resolveName(group.name));
            });
        }

        for (let qi = 0; qi < queue.length; qi += 1) {
            const item = queue[qi];
            const members = Array.isArray(item.def.proxies) ? item.def.proxies : [];
            members.forEach((member) => {
                if (typeof member !== 'string') {
                    return;
                }
                if (member.startsWith('(?') || member.startsWith('^') || member.includes('.*')) {
                    return;
                }
                const finalMember = resolveName(member);
                if (finalMember === item.finalName) {
                    return;
                }
                if (isSatisfied(finalMember)) {
                    return;
                }
                if (plannedFinal.has(finalMember)) {
                    return;
                }
                const depDef = planMap.get(member) || planMap.get(finalMember);
                if (!depDef) {
                    return;
                }
                if (planFinalBySource.has(depDef.name)) {
                    return;
                }
                plannedFinal.set(finalMember, { sourceName: depDef.name, def: depDef });
                planFinalBySource.set(depDef.name, finalMember);
                queue.push({ finalName: finalMember, sourceName: depDef.name, def: depDef });
            });
        }
    }

    const requiredMissing = [];
    entries.forEach((entry) => {
        const target = entry.target;
        if (isSatisfied(target) || plannedFinal.has(target)) {
            return;
        }
        if (!requiredMissing.includes(target)) {
            requiredMissing.push(target);
        }
    });
    if (requiredMissing.length > 0) {
        report.errors.push(
            `以下目标策略组不存在（按 ${missingPolicy} 处理）: ${requiredMissing.join(', ')}`
        );
    }

    let createdGroups = [];
    const createdMap = new Map();
    if (missingPolicy !== 'skip') {
        const createdOrder = [];
        planGroups.forEach((planGroup) => {
            const finalName = planFinalBySource.get(planGroup.name);
            if (!finalName || createdMap.has(finalName)) {
                return;
            }
            const members = [];
            const seen = new Set();
            const rawMembers = Array.isArray(planGroup.proxies) ? planGroup.proxies : [];
            rawMembers.forEach((member) => {
                if (typeof member !== 'string') {
                    return;
                }
                if (member.startsWith('(?') || member.startsWith('^') || member.includes('.*')) {
                    if (!seen.has(member)) {
                        seen.add(member);
                        members.push(member);
                    }
                    return;
                }
                const finalMember = resolveName(member);
                if (finalMember === finalName) {
                    return;
                }
                const valid =
                    builtinSet.has(finalMember) ||
                    proxySet.has(finalMember) ||
                    existingNames.has(finalMember) ||
                    plannedFinal.has(finalMember);
                if (!valid) {
                    return;
                }
                if (!seen.has(finalMember)) {
                    seen.add(finalMember);
                    members.push(finalMember);
                }
            });
            let finalMembers = members;
            if (finalMembers.length === 0) {
                const sourceName = planGroup.name;
                const aiGroup =
                    sourceName === AI_AUTO_GROUP ||
                    sourceName === AI_SELECT_GROUP ||
                    AI_SERVICE_RULES.some((service) => service.name === sourceName);
                if (aiGroup) {
                    finalMembers = ['REJECT'];
                } else if (preset !== 'FULL' && preset !== 'RELAY') {
                    finalMembers = ['DIRECT'];
                } else {
                    finalMembers =
                        plannedFinal.has(DIRECT_SELECT_GROUP) || existingNames.has(DIRECT_SELECT_GROUP)
                            ? [DIRECT_SELECT_GROUP]
                            : ['DIRECT'];
                }
            }
            const group = { ...planGroup, name: finalName, proxies: finalMembers };
            createdMap.set(finalName, group);
            createdOrder.push(finalName);
        });
        createdGroups = createdOrder.map((name) => createdMap.get(name));
    }

    const graph = new Map();
    existingGroups.forEach((group) => {
        if (group && group.name) {
            graph.set(group.name, Array.isArray(group.proxies) ? group.proxies.slice() : []);
        }
    });
    createdMap.forEach((group, name) => {
        graph.set(name, group.proxies.slice());
    });
    const canReach = (from, target, visited) => {
        if (from === target) {
            return true;
        }
        if (visited.has(from)) {
            return false;
        }
        visited.add(from);
        const next = graph.get(from) || [];
        for (let i = 0; i < next.length; i += 1) {
            const member = next[i];
            if (typeof member !== 'string') {
                continue;
            }
            if (member === target) {
                return true;
            }
            if (graph.has(member) && canReach(member, target, visited)) {
                return true;
            }
        }
        return false;
    };
    let changed = true;
    let guard = 0;
    while (changed && guard < 20) {
        changed = false;
        guard += 1;
        createdGroups.forEach((group) => {
            const members = group.proxies.slice();
            const kept = [];
            members.forEach((member) => {
                if (typeof member !== 'string' || !graph.has(member)) {
                    kept.push(member);
                    return;
                }
                const visited = new Set();
                if (member === group.name || canReach(member, group.name, visited)) {
                    report.warnings.push(`检测到策略组循环引用，已移除 ${group.name} -> ${member}`);
                    changed = true;
                    return;
                }
                kept.push(member);
            });
            if (kept.length !== members.length) {
                group.proxies = kept.length > 0 ? kept : ['DIRECT'];
                graph.set(group.name, group.proxies.slice());
            }
        });
    }

    const finalGroups = existingGroups.slice().concat(createdGroups);
    return {
        finalGroups,
        createdGroups,
        createdNames: createdGroups.map((group) => group.name),
    };
}

function mergeRules(userRules, validEntries, config, report) {
    const mode = String(config.mode || 'merge').toLowerCase();
    const entryLines = validEntries.map((entry) => entry.line);
    if (mode === 'replace') {
        const afterLines = [];
        const baseEntries = [];
        validEntries.forEach((entry) => {
            if (entry.category === 'custom' && entry.source === 'customRules.after') {
                afterLines.push(entry.line);
            } else {
                baseEntries.push(entry);
            }
        });
        if (afterLines.length === 0) {
            return baseEntries.map((entry) => entry.line);
        }
        const baseLines = baseEntries.map((entry) => entry.line);
        const matchIndex = baseLines.findIndex((line) => {
            const parsed = parseRuleForProcessing(line);
            return parsed.type === 'MATCH';
        });
        if (matchIndex >= 0) {
            return baseLines.slice(0, matchIndex).concat(afterLines, baseLines.slice(matchIndex));
        }
        return baseLines.concat(afterLines);
    }
    const isMatchLine = (line) => {
        if (typeof line !== 'string') {
            return false;
        }
        const parsed = parseRuleForProcessing(line);
        return parsed.type === 'MATCH';
    };
    const userCatchAllIndex = userRules.findIndex((rule) => isMatchLine(rule));
    const misubMatchLines = entryLines.filter((line) => isMatchLine(line));
    const blockLines = entryLines.filter((line) => !isMatchLine(line));
    const strategy = String((config.merge && config.merge.strategy) || 'user-first').toLowerCase();
    const useMisubMatch =
        config.merge && config.merge.useMisubMatchWhenUserHasNone !== false && misubMatchLines.length > 0;
    let finalRules;
    if (strategy === 'misub-first') {
        finalRules = blockLines.concat(userRules);
    } else {
        const insertAt = userCatchAllIndex >= 0 ? userCatchAllIndex : userRules.length;
        finalRules = userRules.slice(0, insertAt).concat(blockLines, userRules.slice(insertAt));
    }
    if (userCatchAllIndex < 0 && useMisubMatch) {
        finalRules = finalRules.concat([misubMatchLines[misubMatchLines.length - 1]]);
    } else if (misubMatchLines.length > 0) {
        report.omittedMisubMatch = true;
    }
    return finalRules;
}

function dedupeRules(rules, config, report) {
    if (config.merge && config.merge.dedupe === false) {
        return rules;
    }
    const seen = new Set();
    const out = [];
    rules.forEach((rule) => {
        if (typeof rule !== 'string') {
            out.push(rule);
            return;
        }
        const key = rule.trim();
        if (seen.has(key)) {
            report.duplicatesRemoved += 1;
            return;
        }
        seen.add(key);
        out.push(rule);
    });
    return out;
}

function normalizePresetKey(value) {
    let key = String(value || 'FULL').trim();
    if (key.toLowerCase().startsWith('builtin:')) {
        key = key.slice('builtin:'.length);
    }
    const upper = key.toUpperCase();
    if (upper === 'FULL' || upper === 'RELAY') {
        return upper;
    }
    if (MISUB_TEMPLATE_REGISTRY[key]) {
        return key;
    }
    const lower = key.toLowerCase();
    const matched = Object.keys(MISUB_TEMPLATE_REGISTRY).find((id) => id.toLowerCase() === lower);
    if (matched) {
        return matched;
    }
    throw new Error(`[MiSub Rules] 未知预设: ${value}`);
}

function countRuleTypes(entries) {
    const result = {};
    entries.forEach((entry) => {
        const type = entry.parsed.type;
        result[type] = (result[type] || 0) + 1;
    });
    return result;
}

function countBy(entries, key) {
    const result = {};
    entries.forEach((entry) => {
        const value = entry[key];
        if (!value) {
            return;
        }
        result[value] = (result[value] || 0) + 1;
    });
    return result;
}

function createEmptyReport(config) {
    return {
        version: MISUB_SCRIPT_VERSION,
        preset: config.preset,
        mode: config.mode,
        originalRules: 0,
        extractedRules: 0,
        customRulesCount: 0,
        convertedRules: 0,
        unconvertedRules: 0,
        enabledRules: 0,
        validatedRules: 0,
        insertedRules: 0,
        skippedByCategory: 0,
        skippedByService: 0,
        skippedByGroup: 0,
        duplicatesRemoved: 0,
        invalidRules: [],
        warnings: [],
        errors: [],
        providerConflicts: [],
        reusedProviders: [],
        createdProviders: [],
        createdGroups: [],
        createdProxies: 0,
        groupMap: config.groupMap || {},
        ruleTypes: {},
        categories: {},
        services: {},
        omittedMisubMatch: false,
        configActions: {
            base: 'disabled',
            profile: 'disabled',
            dns: 'disabled',
            hosts: 'disabled',
            baseKeys: [],
            profileKeys: [],
            dnsProxyGroup: null,
        },
        fatalError: null,
    };
}

let lastReport = null;

function storeReport(report) {
    lastReport = report;
    try {
        if (typeof globalThis !== 'undefined') {
            globalThis.__MISUB_RULES_REPORT__ = report;
        }
    } catch (e) {
    }
}

function resolveRuntimeConfig(runtimeOptions) {
    let config = cloneValue(MISUB_CONFIG);
    try {
        if (
            typeof globalThis !== 'undefined' &&
            isPlainObject(globalThis.MISUB_RULES_CONFIG_OVERRIDE)
        ) {
            config = mergeRuntimeConfig(config, globalThis.MISUB_RULES_CONFIG_OVERRIDE);
        }
    } catch (e) {
    }
    if (isPlainObject(runtimeOptions)) {
        config = mergeRuntimeConfig(config, runtimeOptions);
    }
    return config;
}

function main(config, runtimeOptions) {
    const cfg = resolveRuntimeConfig(runtimeOptions);
    const report = createEmptyReport(cfg);
    if (!config || typeof config !== 'object' || Array.isArray(config)) {
        storeReport(report);
        return config;
    }
    if (cfg.enabled === false) {
        storeReport(report);
        return { ...config };
    }

    try {
        const presetKey = normalizePresetKey(cfg.preset);
        const isTemplate = Boolean(MISUB_TEMPLATE_REGISTRY[presetKey]);
        const preset = isTemplate ? presetKey : presetKey === 'RELAY' ? 'RELAY' : 'FULL';
        report.preset = preset;
        report.mode = cfg.mode;

        const proxyNames = Array.isArray(config.proxies)
            ? config.proxies.map((proxy) => proxy && (proxy.name || proxy.tag)).filter(Boolean)
            : [];
        const existingGroups = Array.isArray(config['proxy-groups'])
            ? config['proxy-groups'].slice()
            : [];
        const existingProviders = isPlainObject(config['rule-providers'])
            ? { ...config['rule-providers'] }
            : {};

        let rawEntries;
        let templateProviders = null;
        let planGroups;
        if (isTemplate) {
            const templateResult = buildTemplateModel(preset, proxyNames, cfg);
            rawEntries = templateResult.entries;
            templateProviders = templateResult.providers;
            planGroups = templateResult.groups;
            report.originalRules = rawEntries.length;
            report.convertedRules = rawEntries.length;
        } else {
            rawEntries = buildBuiltinRawEntries(preset, cfg, report);
            planGroups = buildBuiltinGroupPlan(preset, proxyNames, cfg);
        }
        report.extractedRules = rawEntries.length;

        const misubEntries = processEntries(rawEntries, cfg, report);
        const customBefore = buildCustomEntries(cfg, 'before', report);
        const customAfter = buildCustomEntries(cfg, 'after', report);
        let candidates = customBefore.concat(misubEntries, customAfter);
        report.enabledRules = candidates.length;

        const providerPlan = resolveProviderPlan(
            candidates,
            cfg,
            existingProviders,
            templateProviders,
            report
        );
        rewriteProviderTags(candidates, providerPlan.tagMap);
        const preProviderSet = new Set(
            Object.keys(existingProviders).concat(Object.keys(providerPlan.defsToAdd))
        );
        candidates = filterProviderReadyEntries(candidates, preProviderSet, report);

        const groupResult = materializeGroups({
            planGroups,
            entries: candidates,
            config: cfg,
            existingGroups,
            proxyNames,
            preset,
            report,
        });
        let finalGroups = groupResult.finalGroups;
        const createdGroupNames = groupResult.createdNames.slice();
        const proxySet = new Set(proxyNames);

        const shouldCreateGlobalGroup =
            cfg.createGlobalGroup === true ||
            (cfg.createGlobalGroup === 'builtin' && !isTemplate);
        if (shouldCreateGlobalGroup) {
            const finalGroupNamesForGlobal = new Set(
                finalGroups.map((group) => group && group.name).filter(Boolean)
            );
            if (!finalGroupNamesForGlobal.has('GLOBAL')) {
                const primarySource = preset === 'RELAY' ? DEFAULT_RELAY_GROUP : DEFAULT_SELECT_GROUP;
                const primary = mapTargetName(primarySource, cfg);
                if (
                    finalGroupNamesForGlobal.has(primary) ||
                    proxySet.has(primary) ||
                    SPECIAL_OUTBOUND_SET.has(primary)
                ) {
                    const globalGroup = {
                        name: 'GLOBAL',
                        type: 'select',
                        proxies: [primary],
                        hidden: true,
                    };
                    const globalIcon = resolveGroupIcon('GLOBAL');
                    if (globalIcon) {
                        globalGroup.icon = globalIcon;
                    }
                    finalGroups = finalGroups.concat([globalGroup]);
                    createdGroupNames.push('GLOBAL');
                } else {
                    report.warnings.push(`无法创建 GLOBAL 策略组：主策略组 ${primary} 不存在`);
                }
            }
        }

        let outputProxies = null;
        if (preset === 'RELAY' && cfg.relay && cfg.relay.enableDialerProxy) {
            const chainGroup = finalGroups.find((group) => group && group.name === CHAIN_PROXY_GROUP);
            const chainCreated = createdGroupNames.includes(CHAIN_PROXY_GROUP);
            if (chainGroup && !chainCreated) {
                report.warnings.push(
                    `链式代理策略组已存在，按配置保护原则不改写其成员，跳过 dialer-proxy 副本生成`
                );
            } else if (chainGroup && Array.isArray(config.proxies)) {
                const existingNames = new Set(
                    config.proxies.map((proxy) => proxy && proxy.name).filter(Boolean)
                );
                const baseProxies = config.proxies.filter((proxy) => {
                    if (!proxy || typeof proxy.name !== 'string') {
                        return false;
                    }
                    return !(
                        proxy.name.startsWith(`${CHAIN_PROXY_GROUP} - `) &&
                        proxy['dialer-proxy'] === ENTRY_NODES_GROUP
                    );
                });
                const newCopies = [];
                const chainNames = [];
                baseProxies.forEach((proxy) => {
                    const copyName = `${CHAIN_PROXY_GROUP} - ${proxy.name}`;
                    chainNames.push(copyName);
                    if (!existingNames.has(copyName)) {
                        newCopies.push({
                            ...proxy,
                            name: copyName,
                            'dialer-proxy': ENTRY_NODES_GROUP,
                        });
                    }
                });
                if (newCopies.length > 0) {
                    outputProxies = config.proxies.concat(newCopies);
                }
                if (chainNames.length > 0) {
                    chainGroup.proxies = chainNames;
                }
                report.createdProxies = newCopies.length;
            }
        }

        const finalGroupNames = new Set(
            finalGroups.map((group) => group && group.name).filter(Boolean)
        );
        const validTargets = new Set(
            proxyNames.concat(Array.from(finalGroupNames), SPECIAL_OUTBOUND_NAMES)
        );
        const validEntries = validateEntryTargets(candidates, validTargets, report);
        report.validatedRules = validEntries.length;

        const referencedFinalTags = new Set();
        validEntries.forEach((entry) => {
            if (entry.parsed.type === 'RULE-SET') {
                referencedFinalTags.add(entry.parsed.value);
            }
        });
        const finalProviders = { ...existingProviders };
        const addedProviderTags = [];
        Object.keys(providerPlan.defsToAdd).forEach((tag) => {
            if (referencedFinalTags.has(tag)) {
                finalProviders[tag] = providerPlan.defsToAdd[tag];
                addedProviderTags.push(tag);
            }
        });
        report.createdProviders = addedProviderTags;
        report.createdGroups = createdGroupNames;

        const userRules = Array.isArray(config.rules) ? config.rules.slice() : [];
        let finalRules = mergeRules(userRules, validEntries, cfg, report);
        finalRules = dedupeRules(finalRules, cfg, report);
        report.insertedRules = finalRules.length;
        report.ruleTypes = countRuleTypes(validEntries);
        report.categories = countBy(validEntries, 'category');
        report.services = countBy(validEntries, 'service');

        if (cfg.strict && (report.invalidRules.length > 0 || report.errors.length > 0)) {
            throw new Error(
                `[MiSub Rules] 严格模式检测到 ${report.invalidRules.length} 条无效规则 / ${report.errors.length} 条错误`
            );
        }

        const result = { ...config };
        result.rules = finalRules;
        if (outputProxies) {
            result.proxies = outputProxies;
        }
        if (Array.isArray(config['proxy-groups']) || finalGroups.length > 0) {
            result['proxy-groups'] = finalGroups;
        }
        if (config['rule-providers'] !== undefined || Object.keys(finalProviders).length > 0) {
            result['rule-providers'] = finalProviders;
        }

        report.configActions = applyMisubRuntimeConfig(
            result,
            cfg,
            {
                finalGroups,
                finalRules,
                finalProviders,
                preset,
            },
            report
        );

        storeReport(report);
        logInfo(
            cfg,
            `preset=${report.preset} mode=${report.mode} rules=${report.insertedRules} ` +
                `groups+${report.createdGroups.length} providers+${report.createdProviders.length} ` +
                `dns=${report.configActions.dns} hosts=${report.configActions.hosts}`
        );
        if (report.warnings.length > 0) {
            logWarn(cfg, report.warnings.join(' | '));
        }
        if (report.invalidRules.length > 0) {
            logWarn(cfg, `丢弃 ${report.invalidRules.length} 条无效规则`);
        }
        return result;
    } catch (error) {
        report.fatalError = String(error && error.message ? error.message : error);
        storeReport(report);
        throw error;
    }
}

function getMisubRulesReport() {
    return lastReport;
}

function getMisubRulesInfo() {
    return {
        version: MISUB_SCRIPT_VERSION,
        config: cloneValue(MISUB_CONFIG),
        presets: ['FULL', 'RELAY'].concat(Object.keys(MISUB_TEMPLATE_REGISTRY)),
        sections: cloneValue(MISUB_RULE_SECTIONS),
        aiServices: cloneValue(AI_SERVICE_RULES),
        aiExtraDomains: AI_EXTRA_DOMAIN_SUFFIXES.slice(),
        wechatDomains: WECHAT_PROXY_DOMAINS.slice(),
        serviceDefs: cloneValue(SERVICE_RULE_DEFS),
        providerSources: cloneValue(RULE_PROVIDER_SOURCES),
        pinnedRevisions: { ...PINNED_RULE_REVISIONS },
        mihomoConfigDefaults: {
            baseValues: { ...MISUB_DEFAULT_BASE_VALUES },
            profileValues: { ...MISUB_DEFAULT_PROFILE_VALUES },
            dns: {
                domestic: [...MISUB_DEFAULT_DNS_DOMESTIC],
                foreign: [...MISUB_DEFAULT_DNS_FOREIGN],
                polluted: [...MISUB_DEFAULT_DNS_POLLUTED],
                defaultNameserver: [...MISUB_DEFAULT_DNS_DEFAULT_NAMESERVER],
                proxyServerNameserver: [...MISUB_DEFAULT_DNS_PROXY_SERVER_NAMESERVER],
                douyinNameservers: [...MISUB_DEFAULT_DNS_DOUYIN_NAMESERVERS],
                fakeIpRange: MISUB_DEFAULT_FAKE_IP_RANGE,
                fakeIpRange6: MISUB_DEFAULT_FAKE_IP_RANGE6,
                fakeIpFilter: [...MISUB_DEFAULT_FAKE_IP_FILTER],
                ruleSetFakeIpFilters: MISUB_RULE_SET_FAKE_IP_FILTERS.map((item) => item.slice()),
            },
            staticHosts: cloneValue(MISUB_DEFAULT_STATIC_HOSTS),
        },
        templates: Object.keys(MISUB_TEMPLATE_REGISTRY).reduce((acc, id) => {
            acc[id] = {
                id: MISUB_TEMPLATE_REGISTRY[id].id,
                name: MISUB_TEMPLATE_REGISTRY[id].name,
                target: MISUB_TEMPLATE_REGISTRY[id].target,
                format: MISUB_TEMPLATE_REGISTRY[id].format,
                description: MISUB_TEMPLATE_REGISTRY[id].description,
                content: MISUB_TEMPLATE_REGISTRY[id].content,
            };
            return acc;
        }, {}),
    };
}

if (typeof module !== 'undefined' && module && module.exports) {
    module.exports = {
        main,
        getMisubRulesReport,
        getMisubRulesInfo,
        MISUB_CONFIG,
        MISUB_SCRIPT_VERSION,
    };
}
