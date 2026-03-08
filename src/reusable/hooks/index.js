import { useState } from "react";

export const useNodeField = (dataField, id, prefix, defaultValue) => {
  const [value, setValue] = useState(
    dataField || id.replace(`${prefix}-`, `${defaultValue}_`),
  );

  return [value, setValue];
};

export const useIOState = (id, data, type) => {
  const prefix = type === "input" ? "customInput" : "customOutput";
  const defaultValue = type === "input" ? "input" : "output";

  const [name, setName] = useNodeField(
    data?.[`${type}Name`],
    id,
    `${prefix}-`,
    `${defaultValue}_`,
  );

  const [fieldType, setFieldType] = useState(data?.[`${type}Type`] || "Text");

  return {
    name,
    setName,
    type: fieldType,
    setType: setFieldType,
  };
};
