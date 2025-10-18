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
import { getStory } from "../graphql/queries";
import { updateStory } from "../graphql/mutations";
const client = generateClient();
export default function StoryUpdateForm(props) {
  const {
    id: idProp,
    story: storyModelProp,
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
    imageUrl: "",
    inviteCode: "",
    inviteCodeForOwner: "",
    locked: false,
  };
  const [title, setTitle] = React.useState(initialValues.title);
  const [imageUrl, setImageUrl] = React.useState(initialValues.imageUrl);
  const [inviteCode, setInviteCode] = React.useState(initialValues.inviteCode);
  const [inviteCodeForOwner, setInviteCodeForOwner] = React.useState(
    initialValues.inviteCodeForOwner
  );
  const [locked, setLocked] = React.useState(initialValues.locked);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = storyRecord
      ? { ...initialValues, ...storyRecord }
      : initialValues;
    setTitle(cleanValues.title);
    setImageUrl(cleanValues.imageUrl);
    setInviteCode(cleanValues.inviteCode);
    setInviteCodeForOwner(cleanValues.inviteCodeForOwner);
    setLocked(cleanValues.locked);
    setErrors({});
  };
  const [storyRecord, setStoryRecord] = React.useState(storyModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getStory.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getStory
        : storyModelProp;
      setStoryRecord(record);
    };
    queryData();
  }, [idProp, storyModelProp]);
  React.useEffect(resetStateValues, [storyRecord]);
  const validations = {
    title: [{ type: "Required" }],
    imageUrl: [{ type: "URL" }],
    inviteCode: [{ type: "Required" }],
    inviteCodeForOwner: [],
    locked: [],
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
          imageUrl: imageUrl ?? null,
          inviteCode,
          inviteCodeForOwner: inviteCodeForOwner ?? null,
          locked: locked ?? null,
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
            query: updateStory.replaceAll("__typename", ""),
            variables: {
              input: {
                id: storyRecord.id,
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
      {...getOverrideProps(overrides, "StoryUpdateForm")}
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
              imageUrl,
              inviteCode,
              inviteCodeForOwner,
              locked,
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
        label="Image url"
        isRequired={false}
        isReadOnly={false}
        value={imageUrl}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              imageUrl: value,
              inviteCode,
              inviteCodeForOwner,
              locked,
            };
            const result = onChange(modelFields);
            value = result?.imageUrl ?? value;
          }
          if (errors.imageUrl?.hasError) {
            runValidationTasks("imageUrl", value);
          }
          setImageUrl(value);
        }}
        onBlur={() => runValidationTasks("imageUrl", imageUrl)}
        errorMessage={errors.imageUrl?.errorMessage}
        hasError={errors.imageUrl?.hasError}
        {...getOverrideProps(overrides, "imageUrl")}
      ></TextField>
      <TextField
        label="Invite code"
        isRequired={true}
        isReadOnly={false}
        value={inviteCode}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              imageUrl,
              inviteCode: value,
              inviteCodeForOwner,
              locked,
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
      <TextField
        label="Invite code for owner"
        isRequired={false}
        isReadOnly={false}
        value={inviteCodeForOwner}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              imageUrl,
              inviteCode,
              inviteCodeForOwner: value,
              locked,
            };
            const result = onChange(modelFields);
            value = result?.inviteCodeForOwner ?? value;
          }
          if (errors.inviteCodeForOwner?.hasError) {
            runValidationTasks("inviteCodeForOwner", value);
          }
          setInviteCodeForOwner(value);
        }}
        onBlur={() =>
          runValidationTasks("inviteCodeForOwner", inviteCodeForOwner)
        }
        errorMessage={errors.inviteCodeForOwner?.errorMessage}
        hasError={errors.inviteCodeForOwner?.hasError}
        {...getOverrideProps(overrides, "inviteCodeForOwner")}
      ></TextField>
      <SwitchField
        label="Locked"
        defaultChecked={false}
        isDisabled={false}
        isChecked={locked}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              title,
              imageUrl,
              inviteCode,
              inviteCodeForOwner,
              locked: value,
            };
            const result = onChange(modelFields);
            value = result?.locked ?? value;
          }
          if (errors.locked?.hasError) {
            runValidationTasks("locked", value);
          }
          setLocked(value);
        }}
        onBlur={() => runValidationTasks("locked", locked)}
        errorMessage={errors.locked?.errorMessage}
        hasError={errors.locked?.hasError}
        {...getOverrideProps(overrides, "locked")}
      ></SwitchField>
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
          isDisabled={!(idProp || storyModelProp)}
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
              !(idProp || storyModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
