export const initialActionItems = [
  {
    id: 1,
    category: "Transactions",
    icon: "payments",
    en: {
      title: "High Value Outflow",
      context: "#TRX-9901 → Target: External Clearing Account"
    },
    hi: {
      title: "उच्च मूल्य बहिर्वाह",
      context: "#TRX-9901 → लक्ष्य: बाहरी समाशोधन खाता"
    },
    status: "pending",
    badge: "PENDING"
  },
  {
    id: 2,
    category: "Security",
    icon: "security",
    en: {
      title: "Privilege Escalation Detected",
      context: "User: sys_agent_04 → Target: Root Vault"
    },
    hi: {
      title: "विशेषाधिकार वृद्धि का पता चला",
      context: "उपयोगकर्ता: sys_agent_04 → लक्ष्य: रूट वॉल्ट"
    },
    status: "pending",
    badge: "CRITICAL"
  },
  {
    id: 3,
    category: "Infrastructure",
    icon: "database",
    en: {
      title: "Schema Migration Request",
      context: "Production [US-WEST-1] → V2.4 Deployment"
    },
    hi: {
      title: "स्कीमा माइग्रेशन अनुरोध",
      context: "उत्पादन [US-WEST-1] → V2.4 परिनियोजन"
    },
    status: "pending",
    badge: "STAGED"
  },
  {
    id: 4,
    category: "Access Control",
    icon: "fingerprint",
    en: {
      title: "Locked Account Recovery",
      context: "Unlock account admin@potentight.com after verification."
    },
    hi: {
      title: "लॉक खाता पुनर्प्राप्ति",
      context: "सत्यापन के बाद खाता admin@potentight.com अनलॉक करें।"
    },
    status: "pending",
    badge: "PENDING"
  },
  {
    id: 5,
    category: "Compliance",
    icon: "description",
    en: {
      title: "GDPR Telemetry Sign-off",
      context: "Approve data release pipeline logs for marketing audit."
    },
    hi: {
      title: "जीडीपीआर टेलीमेट्री साइन-ऑफ",
      context: "विपणन ऑडिट के लिए टेलीमेट्री डेटा रिलीज़ पाइपलाइन लॉग स्वीकृत करें।"
    },
    status: "pending",
    badge: "PENDING"
  }
];

export const anomaliesData = [
  {
    id: "ANM-001",
    timestamp: "14:22:10 UTC",
    metric: "CPU Load Spike",
    severity: "CRITICAL",
    en: {
      description: "Network spike detected on Port 443"
    },
    hi: {
      description: "पोर्ट 443 पर नेटवर्क स्पाइक का पता चला"
    }
  },
  {
    id: "ANM-002",
    timestamp: "14:18:55 UTC",
    metric: "DB Latency Drift",
    severity: "WARNING",
    en: {
      description: "DB Latency above threshold > 400ms"
    },
    hi: {
      description: "डीबी विलंबता सीमा से अधिक > 400ms"
    }
  },
  {
    id: "ANM-003",
    timestamp: "14:15:01 UTC",
    metric: "System Backup Status",
    severity: "INFO",
    en: {
      description: "Automated backup sequence started"
    },
    hi: {
      description: "स्वचालित बैकअप अनुक्रम प्रारंभ हुआ"
    }
  }
];
