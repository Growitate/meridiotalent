import React from "react";

const LOGO_MAP = {
  AWS: { src: "/logos/aws.svg", sizeClass: "h-5 md:h-[22px] w-auto" },
  Azure: { src: "/logos/azure.svg", sizeClass: "h-5 md:h-6 w-auto" },
  "Google Cloud": { src: "/logos/google-cloud.svg", sizeClass: "h-5 md:h-6 w-auto" },
  Snowflake: { src: "/logos/snowflake.svg", sizeClass: "h-5 md:h-6 w-auto" },
  Databricks: { src: "/logos/databricks.svg", sizeClass: "h-5 md:h-6 w-auto" },
  Oracle: { src: "/logos/oracle.svg", sizeClass: "h-6 md:h-7 w-auto" },
  SAP: { src: "/logos/sap.svg", sizeClass: "h-5 md:h-[22px] w-auto" },
  Workday: { src: "/logos/workday.svg", sizeClass: "h-5 md:h-6 w-auto" },
  Salesforce: { src: "/logos/salesforce.svg", sizeClass: "h-6 md:h-7 w-auto" },
  ServiceNow: { src: "/logos/servicenow.svg", sizeClass: "h-3.5 md:h-4 w-auto" },
  Kubernetes: { src: "/logos/kubernetes.svg", sizeClass: "h-5 md:h-6 w-auto" },
  Terraform: { src: "/logos/terraform.svg", sizeClass: "h-5 md:h-6 w-auto" },
  Python: { src: "/logos/python.svg", sizeClass: "h-5 md:h-6 w-auto" },
  Java: { src: "/logos/java.svg", sizeClass: "h-5 md:h-6 w-auto" },
  Kafka: { src: "/logos/kafka.svg", sizeClass: "h-5 md:h-6 w-auto" },
  PyTorch: { src: "/logos/pytorch.svg", sizeClass: "h-5 md:h-6 w-auto" },
  TensorFlow: { src: "/logos/tensorflow.svg", sizeClass: "h-5 md:h-6 w-auto" },
  Splunk: { src: "/logos/splunk.svg", sizeClass: "h-6 md:h-7 w-auto" },
  CrowdStrike: { src: "/logos/crowdstrike.svg", sizeClass: "h-5 md:h-6 w-auto" },
  "Palo Alto": { src: "/logos/palo-alto.svg", sizeClass: "h-5 md:h-6 w-auto" },
};

export default function TechLogoIcon({ name }) {
  const entry = LOGO_MAP[name];
  if (!entry) return null;

  return (
    <img
      src={entry.src}
      alt=""
      aria-hidden="true"
      loading="eager"
      decoding="async"
      className={`${entry.sizeClass} object-contain shrink-0 select-none`}
    />
  );
}
