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
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getNotification } from "../graphql/queries";
import { updateNotification } from "../graphql/mutations";
const client = generateClient();
export default function NotificationUpdateForm(props) {
  const {
    id: idProp,
    notification: notificationModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    title: "",
    message: "",
    timestamp: "",
    isRead: false,
    toUserId: "",
    fromUserId: "",
    storyId: "",
    momentId: "",
    storyName: "",
    storyImageUrl: "",
    inviteCode: "",
    isStoryJoined: false,
    redirectUrl: "",
  };
  const [title, setTitle] = React.useState(initialValues.title);
  const [message, setMessage] = React.useState(initialValues.message);
  const [timestamp, setTimestamp] = React.useState(initialValues.timestamp);
  const [isRead, setIsRead] = React.useState(initialValues.isRead);
  const [toUserId, setToUserId] = React.useState(initialValues.toUserId);
  const [fromUserId, setFromUserId] = React.useState(initialValues.fromUserId);
  const [storyId, setStoryId] = React.useState(initialValues.storyId);
  const [momentId, setMomentId] = React.useState(initialValues.momentId);
  const [storyName, setStoryName] = React.useState(initialValues.storyName);
  const [storyImageUrl, setStoryImageUrl] = React.useState(
    initialValues.storyImageUrl
  );
  const [inviteCode, setInviteCode] = React.useState(initialValues.inviteCode);
  const [isStoryJoined, setIsStoryJoined] = React.useState(
    initialValues.isStoryJoined
  );
  const [redirectUrl, setRedirectUrl] = React.useState(
    initialValues.redirectUrl
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = notificationRecord
      ? { ...initialValues, ...notificationRecord }
      : initialValues;
    setTitle(cleanValues.title);
    setMessage(cleanValues.message);
    setTimestamp(cleanValues.timestamp);
    setIsRead(cleanValues.isRead);
    setToUserId(cleanValues.toUserId);
    setFromUserId(cleanValues.fromUserId);
    setStoryId(cleanValues.storyId);
    setMomentId(cleanValues.momentId);
    setStoryName(cleanValues.storyName);
    setStoryImageUrl(cleanValues.storyImageUrl);
    setInviteCode(cleanValues.inviteCode);
    setIsStoryJoined(cleanValues.isStoryJoined);
    setRedirectUrl(cleanValues.redirectUrl);
    setErrors({});
  };
  const [notificationRecord, setNotificationRecord] = React.useState(
    notificationModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getNotification.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getNotification
        : notificationModelProp;
      setNotificationRecord(record);
    };
    queryData();
  }, [idProp, notificationModelProp]);
  React.useEffect(resetStateValues, [notificationRecord]);
  const validations = {
    title: [{ type: "Required" }],
    message: [{ type: "Required" }],
    timestamp: [],
    isRead: [],
    toUserId: [{ type: "Required" }],
    fromUserId: [],
    storyId: [],
    momentId: [],
    storyName: [],
    storyImageUrl: [{ type: "URL" }],
    inviteCode: [],
    isStoryJoined: [],
    redirectUrl: [{ type: "URL" }],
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
  const convertTimeStampToDate = (ts) => {
    if (Math.abs(Date.now() - ts) < Math.abs(Date.now() - ts * 1000)) {
      return new Date(ts);
    }
    return new Date(ts * 1000);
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
          title,
          message,
          timestamp: timestamp ?? null,
          isRead: isRead ?? null,
          toUserId,
          fromUserId: fromUserId ?? null,
          storyId: storyId ?? null,
          momentId: momentId ?? null,
          storyName: storyName ?? null,
          storyImageUrl: storyImageUrl ?? null,
          inviteCode: inviteCode ?? null,
          isStoryJoined: isStoryJoined ?? null,
          redirectUrl: redirectUrl ?? null,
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
          await client.graphql({
            query: updateNotification.replaceAll("__typename", ""),
            variables: {
              input: {
                id: notificationRecord.id,
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "NotificationUpdateForm")}
      {...rest}
    >
      <TextField
        label="Title"
        isRequired={true}
        isReadOnly={false}
        value={title}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title: value,
              message,
              timestamp,
              isRead,
              toUserId,
              fromUserId,
              storyId,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.title ?? value;
          }
          if (errors.title?.hasError) {
            runValidationTasks("title", value);
          }
          setTitle(value);
        }}
        onBlur={() => runValidationTasks("title", title)}
        errorMessage={errors.title?.errorMessage}
        hasError={errors.title?.hasError}
        {...getOverrideProps(overrides, "title")}
      ></TextField>
      <TextField
        label="Message"
        isRequired={true}
        isReadOnly={false}
        value={message}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              message: value,
              timestamp,
              isRead,
              toUserId,
              fromUserId,
              storyId,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.message ?? value;
          }
          if (errors.message?.hasError) {
            runValidationTasks("message", value);
          }
          setMessage(value);
        }}
        onBlur={() => runValidationTasks("message", message)}
        errorMessage={errors.message?.errorMessage}
        hasError={errors.message?.hasError}
        {...getOverrideProps(overrides, "message")}
      ></TextField>
      <TextField
        label="Timestamp"
        isRequired={false}
        isReadOnly={false}
        type="datetime-local"
        value={timestamp && convertToLocal(convertTimeStampToDate(timestamp))}
        onChange={(e) => {
          let value =
            e.target.value === "" ? "" : Number(new Date(e.target.value));
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp: value,
              isRead,
              toUserId,
              fromUserId,
              storyId,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.timestamp ?? value;
          }
          if (errors.timestamp?.hasError) {
            runValidationTasks("timestamp", value);
          }
          setTimestamp(value);
        }}
        onBlur={() => runValidationTasks("timestamp", timestamp)}
        errorMessage={errors.timestamp?.errorMessage}
        hasError={errors.timestamp?.hasError}
        {...getOverrideProps(overrides, "timestamp")}
      ></TextField>
      <SwitchField
        label="Is read"
        defaultChecked={false}
        isDisabled={false}
        isChecked={isRead}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead: value,
              toUserId,
              fromUserId,
              storyId,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.isRead ?? value;
          }
          if (errors.isRead?.hasError) {
            runValidationTasks("isRead", value);
          }
          setIsRead(value);
        }}
        onBlur={() => runValidationTasks("isRead", isRead)}
        errorMessage={errors.isRead?.errorMessage}
        hasError={errors.isRead?.hasError}
        {...getOverrideProps(overrides, "isRead")}
      ></SwitchField>
      <TextField
        label="To user id"
        isRequired={true}
        isReadOnly={false}
        value={toUserId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead,
              toUserId: value,
              fromUserId,
              storyId,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.toUserId ?? value;
          }
          if (errors.toUserId?.hasError) {
            runValidationTasks("toUserId", value);
          }
          setToUserId(value);
        }}
        onBlur={() => runValidationTasks("toUserId", toUserId)}
        errorMessage={errors.toUserId?.errorMessage}
        hasError={errors.toUserId?.hasError}
        {...getOverrideProps(overrides, "toUserId")}
      ></TextField>
      <TextField
        label="From user id"
        isRequired={false}
        isReadOnly={false}
        value={fromUserId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead,
              toUserId,
              fromUserId: value,
              storyId,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.fromUserId ?? value;
          }
          if (errors.fromUserId?.hasError) {
            runValidationTasks("fromUserId", value);
          }
          setFromUserId(value);
        }}
        onBlur={() => runValidationTasks("fromUserId", fromUserId)}
        errorMessage={errors.fromUserId?.errorMessage}
        hasError={errors.fromUserId?.hasError}
        {...getOverrideProps(overrides, "fromUserId")}
      ></TextField>
      <TextField
        label="Story id"
        isRequired={false}
        isReadOnly={false}
        value={storyId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead,
              toUserId,
              fromUserId,
              storyId: value,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.storyId ?? value;
          }
          if (errors.storyId?.hasError) {
            runValidationTasks("storyId", value);
          }
          setStoryId(value);
        }}
        onBlur={() => runValidationTasks("storyId", storyId)}
        errorMessage={errors.storyId?.errorMessage}
        hasError={errors.storyId?.hasError}
        {...getOverrideProps(overrides, "storyId")}
      ></TextField>
      <TextField
        label="Moment id"
        isRequired={false}
        isReadOnly={false}
        value={momentId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead,
              toUserId,
              fromUserId,
              storyId,
              momentId: value,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.momentId ?? value;
          }
          if (errors.momentId?.hasError) {
            runValidationTasks("momentId", value);
          }
          setMomentId(value);
        }}
        onBlur={() => runValidationTasks("momentId", momentId)}
        errorMessage={errors.momentId?.errorMessage}
        hasError={errors.momentId?.hasError}
        {...getOverrideProps(overrides, "momentId")}
      ></TextField>
      <TextField
        label="Story name"
        isRequired={false}
        isReadOnly={false}
        value={storyName}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead,
              toUserId,
              fromUserId,
              storyId,
              momentId,
              storyName: value,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.storyName ?? value;
          }
          if (errors.storyName?.hasError) {
            runValidationTasks("storyName", value);
          }
          setStoryName(value);
        }}
        onBlur={() => runValidationTasks("storyName", storyName)}
        errorMessage={errors.storyName?.errorMessage}
        hasError={errors.storyName?.hasError}
        {...getOverrideProps(overrides, "storyName")}
      ></TextField>
      <TextField
        label="Story image url"
        isRequired={false}
        isReadOnly={false}
        value={storyImageUrl}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead,
              toUserId,
              fromUserId,
              storyId,
              momentId,
              storyName,
              storyImageUrl: value,
              inviteCode,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.storyImageUrl ?? value;
          }
          if (errors.storyImageUrl?.hasError) {
            runValidationTasks("storyImageUrl", value);
          }
          setStoryImageUrl(value);
        }}
        onBlur={() => runValidationTasks("storyImageUrl", storyImageUrl)}
        errorMessage={errors.storyImageUrl?.errorMessage}
        hasError={errors.storyImageUrl?.hasError}
        {...getOverrideProps(overrides, "storyImageUrl")}
      ></TextField>
      <TextField
        label="Invite code"
        isRequired={false}
        isReadOnly={false}
        value={inviteCode}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead,
              toUserId,
              fromUserId,
              storyId,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode: value,
              isStoryJoined,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.inviteCode ?? value;
          }
          if (errors.inviteCode?.hasError) {
            runValidationTasks("inviteCode", value);
          }
          setInviteCode(value);
        }}
        onBlur={() => runValidationTasks("inviteCode", inviteCode)}
        errorMessage={errors.inviteCode?.errorMessage}
        hasError={errors.inviteCode?.hasError}
        {...getOverrideProps(overrides, "inviteCode")}
      ></TextField>
      <SwitchField
        label="Is story joined"
        defaultChecked={false}
        isDisabled={false}
        isChecked={isStoryJoined}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead,
              toUserId,
              fromUserId,
              storyId,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined: value,
              redirectUrl,
            };
            const result = onChange(modelFields);
            value = result?.isStoryJoined ?? value;
          }
          if (errors.isStoryJoined?.hasError) {
            runValidationTasks("isStoryJoined", value);
          }
          setIsStoryJoined(value);
        }}
        onBlur={() => runValidationTasks("isStoryJoined", isStoryJoined)}
        errorMessage={errors.isStoryJoined?.errorMessage}
        hasError={errors.isStoryJoined?.hasError}
        {...getOverrideProps(overrides, "isStoryJoined")}
      ></SwitchField>
      <TextField
        label="Redirect url"
        isRequired={false}
        isReadOnly={false}
        value={redirectUrl}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              message,
              timestamp,
              isRead,
              toUserId,
              fromUserId,
              storyId,
              momentId,
              storyName,
              storyImageUrl,
              inviteCode,
              isStoryJoined,
              redirectUrl: value,
            };
            const result = onChange(modelFields);
            value = result?.redirectUrl ?? value;
          }
          if (errors.redirectUrl?.hasError) {
            runValidationTasks("redirectUrl", value);
          }
          setRedirectUrl(value);
        }}
        onBlur={() => runValidationTasks("redirectUrl", redirectUrl)}
        errorMessage={errors.redirectUrl?.errorMessage}
        hasError={errors.redirectUrl?.hasError}
        {...getOverrideProps(overrides, "redirectUrl")}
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
          isDisabled={!(idProp || notificationModelProp)}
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
              !(idProp || notificationModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
