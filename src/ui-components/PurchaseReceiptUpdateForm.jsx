/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

/* eslint-disable */
import * as React from "react";
import {
  Button,
  Flex,
  Grid,
  SwitchField,
  TextField,
} from "@aws-amplify/ui-react";
import { PurchaseReceipt } from "../models";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { DataStore } from "aws-amplify/datastore";
export default function PurchaseReceiptUpdateForm(props) {
  const {
    id: idProp,
    purchaseReceipt: purchaseReceiptModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    userId: "",
    platform: "",
    receiptData: "",
    transactionId: "",
    originalTransactionId: "",
    productId: "",
    purchaseDate: "",
    expiresDate: "",
    isValid: false,
    validationDate: "",
  };
  const [userId, setUserId] = React.useState(initialValues.userId);
  const [platform, setPlatform] = React.useState(initialValues.platform);
  const [receiptData, setReceiptData] = React.useState(
    initialValues.receiptData
  );
  const [transactionId, setTransactionId] = React.useState(
    initialValues.transactionId
  );
  const [originalTransactionId, setOriginalTransactionId] = React.useState(
    initialValues.originalTransactionId
  );
  const [productId, setProductId] = React.useState(initialValues.productId);
  const [purchaseDate, setPurchaseDate] = React.useState(
    initialValues.purchaseDate
  );
  const [expiresDate, setExpiresDate] = React.useState(
    initialValues.expiresDate
  );
  const [isValid, setIsValid] = React.useState(initialValues.isValid);
  const [validationDate, setValidationDate] = React.useState(
    initialValues.validationDate
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = purchaseReceiptRecord
      ? { ...initialValues, ...purchaseReceiptRecord }
      : initialValues;
    setUserId(cleanValues.userId);
    setPlatform(cleanValues.platform);
    setReceiptData(cleanValues.receiptData);
    setTransactionId(cleanValues.transactionId);
    setOriginalTransactionId(cleanValues.originalTransactionId);
    setProductId(cleanValues.productId);
    setPurchaseDate(cleanValues.purchaseDate);
    setExpiresDate(cleanValues.expiresDate);
    setIsValid(cleanValues.isValid);
    setValidationDate(cleanValues.validationDate);
    setErrors({});
  };
  const [purchaseReceiptRecord, setPurchaseReceiptRecord] = React.useState(
    purchaseReceiptModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? await DataStore.query(PurchaseReceipt, idProp)
        : purchaseReceiptModelProp;
      setPurchaseReceiptRecord(record);
    };
    queryData();
  }, [idProp, purchaseReceiptModelProp]);
  React.useEffect(resetStateValues, [purchaseReceiptRecord]);
  const validations = {
    userId: [{ type: "Required" }],
    platform: [{ type: "Required" }],
    receiptData: [{ type: "Required" }],
    transactionId: [],
    originalTransactionId: [],
    productId: [{ type: "Required" }],
    purchaseDate: [{ type: "Required" }],
    expiresDate: [],
    isValid: [],
    validationDate: [],
  };
  const runValidationTasks = async (
    fieldName,
    currentValue,
    getDisplayValue
  ) => {
    const value =
      currentValue && getDisplayValue
        ? getDisplayValue(currentValue)
        : currentValue;
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };
  const convertToLocal = (date) => {
    const df = new Intl.DateTimeFormat("default", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      calendar: "iso8601",
      numberingSystem: "latn",
      hourCycle: "h23",
    });
    const parts = df.formatToParts(date).reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
    return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
  };
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          userId,
          platform,
          receiptData,
          transactionId,
          originalTransactionId,
          productId,
          purchaseDate,
          expiresDate,
          isValid,
          validationDate,
        };
        const validationResponses = await Promise.all(
          Object.keys(validations).reduce((promises, fieldName) => {
            if (Array.isArray(modelFields[fieldName])) {
              promises.push(
                ...modelFields[fieldName].map((item) =>
                  runValidationTasks(fieldName, item)
                )
              );
              return promises;
            }
            promises.push(
              runValidationTasks(fieldName, modelFields[fieldName])
            );
            return promises;
          }, [])
        );
        if (validationResponses.some((r) => r.hasError)) {
          return;
        }
        if (onSubmit) {
          modelFields = onSubmit(modelFields);
        }
        try {
          Object.entries(modelFields).forEach(([key, value]) => {
            if (typeof value === "string" && value === "") {
              modelFields[key] = null;
            }
          });
          await DataStore.save(
            PurchaseReceipt.copyOf(purchaseReceiptRecord, (updated) => {
              Object.assign(updated, modelFields);
            })
          );
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            onError(modelFields, err.message);
          }
        }
      }}
      {...getOverrideProps(overrides, "PurchaseReceiptUpdateForm")}
      {...rest}
    >
      <TextField
        label="User id"
        isRequired={true}
        isReadOnly={false}
        value={userId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userId: value,
              platform,
              receiptData,
              transactionId,
              originalTransactionId,
              productId,
              purchaseDate,
              expiresDate,
              isValid,
              validationDate,
            };
            const result = onChange(modelFields);
            value = result?.userId ?? value;
          }
          if (errors.userId?.hasError) {
            runValidationTasks("userId", value);
          }
          setUserId(value);
        }}
        onBlur={() => runValidationTasks("userId", userId)}
        errorMessage={errors.userId?.errorMessage}
        hasError={errors.userId?.hasError}
        {...getOverrideProps(overrides, "userId")}
      ></TextField>
      <TextField
        label="Platform"
        isRequired={true}
        isReadOnly={false}
        value={platform}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userId,
              platform: value,
              receiptData,
              transactionId,
              originalTransactionId,
              productId,
              purchaseDate,
              expiresDate,
              isValid,
              validationDate,
            };
            const result = onChange(modelFields);
            value = result?.platform ?? value;
          }
          if (errors.platform?.hasError) {
            runValidationTasks("platform", value);
          }
          setPlatform(value);
        }}
        onBlur={() => runValidationTasks("platform", platform)}
        errorMessage={errors.platform?.errorMessage}
        hasError={errors.platform?.hasError}
        {...getOverrideProps(overrides, "platform")}
      ></TextField>
      <TextField
        label="Receipt data"
        isRequired={true}
        isReadOnly={false}
        value={receiptData}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userId,
              platform,
              receiptData: value,
              transactionId,
              originalTransactionId,
              productId,
              purchaseDate,
              expiresDate,
              isValid,
              validationDate,
            };
            const result = onChange(modelFields);
            value = result?.receiptData ?? value;
          }
          if (errors.receiptData?.hasError) {
            runValidationTasks("receiptData", value);
          }
          setReceiptData(value);
        }}
        onBlur={() => runValidationTasks("receiptData", receiptData)}
        errorMessage={errors.receiptData?.errorMessage}
        hasError={errors.receiptData?.hasError}
        {...getOverrideProps(overrides, "receiptData")}
      ></TextField>
      <TextField
        label="Transaction id"
        isRequired={false}
        isReadOnly={false}
        value={transactionId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userId,
              platform,
              receiptData,
              transactionId: value,
              originalTransactionId,
              productId,
              purchaseDate,
              expiresDate,
              isValid,
              validationDate,
            };
            const result = onChange(modelFields);
            value = result?.transactionId ?? value;
          }
          if (errors.transactionId?.hasError) {
            runValidationTasks("transactionId", value);
          }
          setTransactionId(value);
        }}
        onBlur={() => runValidationTasks("transactionId", transactionId)}
        errorMessage={errors.transactionId?.errorMessage}
        hasError={errors.transactionId?.hasError}
        {...getOverrideProps(overrides, "transactionId")}
      ></TextField>
      <TextField
        label="Original transaction id"
        isRequired={false}
        isReadOnly={false}
        value={originalTransactionId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userId,
              platform,
              receiptData,
              transactionId,
              originalTransactionId: value,
              productId,
              purchaseDate,
              expiresDate,
              isValid,
              validationDate,
            };
            const result = onChange(modelFields);
            value = result?.originalTransactionId ?? value;
          }
          if (errors.originalTransactionId?.hasError) {
            runValidationTasks("originalTransactionId", value);
          }
          setOriginalTransactionId(value);
        }}
        onBlur={() =>
          runValidationTasks("originalTransactionId", originalTransactionId)
        }
        errorMessage={errors.originalTransactionId?.errorMessage}
        hasError={errors.originalTransactionId?.hasError}
        {...getOverrideProps(overrides, "originalTransactionId")}
      ></TextField>
      <TextField
        label="Product id"
        isRequired={true}
        isReadOnly={false}
        value={productId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userId,
              platform,
              receiptData,
              transactionId,
              originalTransactionId,
              productId: value,
              purchaseDate,
              expiresDate,
              isValid,
              validationDate,
            };
            const result = onChange(modelFields);
            value = result?.productId ?? value;
          }
          if (errors.productId?.hasError) {
            runValidationTasks("productId", value);
          }
          setProductId(value);
        }}
        onBlur={() => runValidationTasks("productId", productId)}
        errorMessage={errors.productId?.errorMessage}
        hasError={errors.productId?.hasError}
        {...getOverrideProps(overrides, "productId")}
      ></TextField>
      <TextField
        label="Purchase date"
        isRequired={true}
        isReadOnly={false}
        type="datetime-local"
        value={purchaseDate && convertToLocal(new Date(purchaseDate))}
        onChange={(e) => {
          let value =
            e.target.value === "" ? "" : new Date(e.target.value).toISOString();
          if (onChange) {
            const modelFields = {
              userId,
              platform,
              receiptData,
              transactionId,
              originalTransactionId,
              productId,
              purchaseDate: value,
              expiresDate,
              isValid,
              validationDate,
            };
            const result = onChange(modelFields);
            value = result?.purchaseDate ?? value;
          }
          if (errors.purchaseDate?.hasError) {
            runValidationTasks("purchaseDate", value);
          }
          setPurchaseDate(value);
        }}
        onBlur={() => runValidationTasks("purchaseDate", purchaseDate)}
        errorMessage={errors.purchaseDate?.errorMessage}
        hasError={errors.purchaseDate?.hasError}
        {...getOverrideProps(overrides, "purchaseDate")}
      ></TextField>
      <TextField
        label="Expires date"
        isRequired={false}
        isReadOnly={false}
        type="datetime-local"
        value={expiresDate && convertToLocal(new Date(expiresDate))}
        onChange={(e) => {
          let value =
            e.target.value === "" ? "" : new Date(e.target.value).toISOString();
          if (onChange) {
            const modelFields = {
              userId,
              platform,
              receiptData,
              transactionId,
              originalTransactionId,
              productId,
              purchaseDate,
              expiresDate: value,
              isValid,
              validationDate,
            };
            const result = onChange(modelFields);
            value = result?.expiresDate ?? value;
          }
          if (errors.expiresDate?.hasError) {
            runValidationTasks("expiresDate", value);
          }
          setExpiresDate(value);
        }}
        onBlur={() => runValidationTasks("expiresDate", expiresDate)}
        errorMessage={errors.expiresDate?.errorMessage}
        hasError={errors.expiresDate?.hasError}
        {...getOverrideProps(overrides, "expiresDate")}
      ></TextField>
      <SwitchField
        label="Is valid"
        defaultChecked={false}
        isDisabled={false}
        isChecked={isValid}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              userId,
              platform,
              receiptData,
              transactionId,
              originalTransactionId,
              productId,
              purchaseDate,
              expiresDate,
              isValid: value,
              validationDate,
            };
            const result = onChange(modelFields);
            value = result?.isValid ?? value;
          }
          if (errors.isValid?.hasError) {
            runValidationTasks("isValid", value);
          }
          setIsValid(value);
        }}
        onBlur={() => runValidationTasks("isValid", isValid)}
        errorMessage={errors.isValid?.errorMessage}
        hasError={errors.isValid?.hasError}
        {...getOverrideProps(overrides, "isValid")}
      ></SwitchField>
      <TextField
        label="Validation date"
        isRequired={false}
        isReadOnly={false}
        type="datetime-local"
        value={validationDate && convertToLocal(new Date(validationDate))}
        onChange={(e) => {
          let value =
            e.target.value === "" ? "" : new Date(e.target.value).toISOString();
          if (onChange) {
            const modelFields = {
              userId,
              platform,
              receiptData,
              transactionId,
              originalTransactionId,
              productId,
              purchaseDate,
              expiresDate,
              isValid,
              validationDate: value,
            };
            const result = onChange(modelFields);
            value = result?.validationDate ?? value;
          }
          if (errors.validationDate?.hasError) {
            runValidationTasks("validationDate", value);
          }
          setValidationDate(value);
        }}
        onBlur={() => runValidationTasks("validationDate", validationDate)}
        errorMessage={errors.validationDate?.errorMessage}
        hasError={errors.validationDate?.hasError}
        {...getOverrideProps(overrides, "validationDate")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Reset"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          isDisabled={!(idProp || purchaseReceiptModelProp)}
          {...getOverrideProps(overrides, "ResetButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={
              !(idProp || purchaseReceiptModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
