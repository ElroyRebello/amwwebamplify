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
import { getUser } from "../graphql/queries";
import { updateUser } from "../graphql/mutations";
const client = generateClient();
export default function UserUpdateForm(props) {
  const {
    id: idProp,
    user: userModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    name: "",
    lastName: "",
    email: "",
    imageUrl: "",
    bio: "",
    funFacts: "",
    sharingMoments: "",
    isAccountProtected: false,
    dateOfBirth: "",
    gender: "",
  };
  const [name, setName] = React.useState(initialValues.name);
  const [lastName, setLastName] = React.useState(initialValues.lastName);
  const [email, setEmail] = React.useState(initialValues.email);
  const [imageUrl, setImageUrl] = React.useState(initialValues.imageUrl);
  const [bio, setBio] = React.useState(initialValues.bio);
  const [funFacts, setFunFacts] = React.useState(initialValues.funFacts);
  const [sharingMoments, setSharingMoments] = React.useState(
    initialValues.sharingMoments
  );
  const [isAccountProtected, setIsAccountProtected] = React.useState(
    initialValues.isAccountProtected
  );
  const [dateOfBirth, setDateOfBirth] = React.useState(
    initialValues.dateOfBirth
  );
  const [gender, setGender] = React.useState(initialValues.gender);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = userRecord
      ? { ...initialValues, ...userRecord }
      : initialValues;
    setName(cleanValues.name);
    setLastName(cleanValues.lastName);
    setEmail(cleanValues.email);
    setImageUrl(cleanValues.imageUrl);
    setBio(cleanValues.bio);
    setFunFacts(cleanValues.funFacts);
    setSharingMoments(cleanValues.sharingMoments);
    setIsAccountProtected(cleanValues.isAccountProtected);
    setDateOfBirth(cleanValues.dateOfBirth);
    setGender(cleanValues.gender);
    setErrors({});
  };
  const [userRecord, setUserRecord] = React.useState(userModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getUser.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getUser
        : userModelProp;
      setUserRecord(record);
    };
    queryData();
  }, [idProp, userModelProp]);
  React.useEffect(resetStateValues, [userRecord]);
  const validations = {
    name: [{ type: "Required" }],
    lastName: [],
    email: [{ type: "Required" }, { type: "Email" }],
    imageUrl: [{ type: "URL" }],
    bio: [],
    funFacts: [],
    sharingMoments: [],
    isAccountProtected: [],
    dateOfBirth: [],
    gender: [],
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
          name,
          lastName: lastName ?? null,
          email,
          imageUrl: imageUrl ?? null,
          bio: bio ?? null,
          funFacts: funFacts ?? null,
          sharingMoments: sharingMoments ?? null,
          isAccountProtected: isAccountProtected ?? null,
          dateOfBirth: dateOfBirth ?? null,
          gender: gender ?? null,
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
            query: updateUser.replaceAll("__typename", ""),
            variables: {
              input: {
                id: userRecord.id,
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
      {...getOverrideProps(overrides, "UserUpdateForm")}
      {...rest}
    >
      <TextField
        label="Name"
        isRequired={true}
        isReadOnly={false}
        value={name}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              name: value,
              lastName,
              email,
              imageUrl,
              bio,
              funFacts,
              sharingMoments,
              isAccountProtected,
              dateOfBirth,
              gender,
            };
            const result = onChange(modelFields);
            value = result?.name ?? value;
          }
          if (errors.name?.hasError) {
            runValidationTasks("name", value);
          }
          setName(value);
        }}
        onBlur={() => runValidationTasks("name", name)}
        errorMessage={errors.name?.errorMessage}
        hasError={errors.name?.hasError}
        {...getOverrideProps(overrides, "name")}
      ></TextField>
      <TextField
        label="Last name"
        isRequired={false}
        isReadOnly={false}
        value={lastName}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              name,
              lastName: value,
              email,
              imageUrl,
              bio,
              funFacts,
              sharingMoments,
              isAccountProtected,
              dateOfBirth,
              gender,
            };
            const result = onChange(modelFields);
            value = result?.lastName ?? value;
          }
          if (errors.lastName?.hasError) {
            runValidationTasks("lastName", value);
          }
          setLastName(value);
        }}
        onBlur={() => runValidationTasks("lastName", lastName)}
        errorMessage={errors.lastName?.errorMessage}
        hasError={errors.lastName?.hasError}
        {...getOverrideProps(overrides, "lastName")}
      ></TextField>
      <TextField
        label="Email"
        isRequired={true}
        isReadOnly={false}
        value={email}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              name,
              lastName,
              email: value,
              imageUrl,
              bio,
              funFacts,
              sharingMoments,
              isAccountProtected,
              dateOfBirth,
              gender,
            };
            const result = onChange(modelFields);
            value = result?.email ?? value;
          }
          if (errors.email?.hasError) {
            runValidationTasks("email", value);
          }
          setEmail(value);
        }}
        onBlur={() => runValidationTasks("email", email)}
        errorMessage={errors.email?.errorMessage}
        hasError={errors.email?.hasError}
        {...getOverrideProps(overrides, "email")}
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
              name,
              lastName,
              email,
              imageUrl: value,
              bio,
              funFacts,
              sharingMoments,
              isAccountProtected,
              dateOfBirth,
              gender,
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
        label="Bio"
        isRequired={false}
        isReadOnly={false}
        value={bio}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              name,
              lastName,
              email,
              imageUrl,
              bio: value,
              funFacts,
              sharingMoments,
              isAccountProtected,
              dateOfBirth,
              gender,
            };
            const result = onChange(modelFields);
            value = result?.bio ?? value;
          }
          if (errors.bio?.hasError) {
            runValidationTasks("bio", value);
          }
          setBio(value);
        }}
        onBlur={() => runValidationTasks("bio", bio)}
        errorMessage={errors.bio?.errorMessage}
        hasError={errors.bio?.hasError}
        {...getOverrideProps(overrides, "bio")}
      ></TextField>
      <TextField
        label="Fun facts"
        isRequired={false}
        isReadOnly={false}
        value={funFacts}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              name,
              lastName,
              email,
              imageUrl,
              bio,
              funFacts: value,
              sharingMoments,
              isAccountProtected,
              dateOfBirth,
              gender,
            };
            const result = onChange(modelFields);
            value = result?.funFacts ?? value;
          }
          if (errors.funFacts?.hasError) {
            runValidationTasks("funFacts", value);
          }
          setFunFacts(value);
        }}
        onBlur={() => runValidationTasks("funFacts", funFacts)}
        errorMessage={errors.funFacts?.errorMessage}
        hasError={errors.funFacts?.hasError}
        {...getOverrideProps(overrides, "funFacts")}
      ></TextField>
      <TextField
        label="Sharing moments"
        isRequired={false}
        isReadOnly={false}
        value={sharingMoments}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              name,
              lastName,
              email,
              imageUrl,
              bio,
              funFacts,
              sharingMoments: value,
              isAccountProtected,
              dateOfBirth,
              gender,
            };
            const result = onChange(modelFields);
            value = result?.sharingMoments ?? value;
          }
          if (errors.sharingMoments?.hasError) {
            runValidationTasks("sharingMoments", value);
          }
          setSharingMoments(value);
        }}
        onBlur={() => runValidationTasks("sharingMoments", sharingMoments)}
        errorMessage={errors.sharingMoments?.errorMessage}
        hasError={errors.sharingMoments?.hasError}
        {...getOverrideProps(overrides, "sharingMoments")}
      ></TextField>
      <SwitchField
        label="Is account protected"
        defaultChecked={false}
        isDisabled={false}
        isChecked={isAccountProtected}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              name,
              lastName,
              email,
              imageUrl,
              bio,
              funFacts,
              sharingMoments,
              isAccountProtected: value,
              dateOfBirth,
              gender,
            };
            const result = onChange(modelFields);
            value = result?.isAccountProtected ?? value;
          }
          if (errors.isAccountProtected?.hasError) {
            runValidationTasks("isAccountProtected", value);
          }
          setIsAccountProtected(value);
        }}
        onBlur={() =>
          runValidationTasks("isAccountProtected", isAccountProtected)
        }
        errorMessage={errors.isAccountProtected?.errorMessage}
        hasError={errors.isAccountProtected?.hasError}
        {...getOverrideProps(overrides, "isAccountProtected")}
      ></SwitchField>
      <TextField
        label="Date of birth"
        isRequired={false}
        isReadOnly={false}
        type="date"
        value={dateOfBirth}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              name,
              lastName,
              email,
              imageUrl,
              bio,
              funFacts,
              sharingMoments,
              isAccountProtected,
              dateOfBirth: value,
              gender,
            };
            const result = onChange(modelFields);
            value = result?.dateOfBirth ?? value;
          }
          if (errors.dateOfBirth?.hasError) {
            runValidationTasks("dateOfBirth", value);
          }
          setDateOfBirth(value);
        }}
        onBlur={() => runValidationTasks("dateOfBirth", dateOfBirth)}
        errorMessage={errors.dateOfBirth?.errorMessage}
        hasError={errors.dateOfBirth?.hasError}
        {...getOverrideProps(overrides, "dateOfBirth")}
      ></TextField>
      <TextField
        label="Gender"
        isRequired={false}
        isReadOnly={false}
        value={gender}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              name,
              lastName,
              email,
              imageUrl,
              bio,
              funFacts,
              sharingMoments,
              isAccountProtected,
              dateOfBirth,
              gender: value,
            };
            const result = onChange(modelFields);
            value = result?.gender ?? value;
          }
          if (errors.gender?.hasError) {
            runValidationTasks("gender", value);
          }
          setGender(value);
        }}
        onBlur={() => runValidationTasks("gender", gender)}
        errorMessage={errors.gender?.errorMessage}
        hasError={errors.gender?.hasError}
        {...getOverrideProps(overrides, "gender")}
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
          isDisabled={!(idProp || userModelProp)}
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
              !(idProp || userModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
