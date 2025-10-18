/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, SwitchFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
export declare type EscapeHatchProps = {
    [elementHierarchy: string]: Record<string, unknown>;
} | null;
export declare type VariantValues = {
    [key: string]: string;
};
export declare type Variant = {
    variantValues: VariantValues;
    overrides: EscapeHatchProps;
};
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type NotificationUpdateFormInputValues = {
    title?: string;
    message?: string;
    timestamp?: number;
    isRead?: boolean;
    toUserId?: string;
    fromUserId?: string;
    storyId?: string;
    momentId?: string;
    storyName?: string;
    storyImageUrl?: string;
    inviteCode?: string;
    isStoryJoined?: boolean;
    redirectUrl?: string;
};
export declare type NotificationUpdateFormValidationValues = {
    title?: ValidationFunction<string>;
    message?: ValidationFunction<string>;
    timestamp?: ValidationFunction<number>;
    isRead?: ValidationFunction<boolean>;
    toUserId?: ValidationFunction<string>;
    fromUserId?: ValidationFunction<string>;
    storyId?: ValidationFunction<string>;
    momentId?: ValidationFunction<string>;
    storyName?: ValidationFunction<string>;
    storyImageUrl?: ValidationFunction<string>;
    inviteCode?: ValidationFunction<string>;
    isStoryJoined?: ValidationFunction<boolean>;
    redirectUrl?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type NotificationUpdateFormOverridesProps = {
    NotificationUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    title?: PrimitiveOverrideProps<TextFieldProps>;
    message?: PrimitiveOverrideProps<TextFieldProps>;
    timestamp?: PrimitiveOverrideProps<TextFieldProps>;
    isRead?: PrimitiveOverrideProps<SwitchFieldProps>;
    toUserId?: PrimitiveOverrideProps<TextFieldProps>;
    fromUserId?: PrimitiveOverrideProps<TextFieldProps>;
    storyId?: PrimitiveOverrideProps<TextFieldProps>;
    momentId?: PrimitiveOverrideProps<TextFieldProps>;
    storyName?: PrimitiveOverrideProps<TextFieldProps>;
    storyImageUrl?: PrimitiveOverrideProps<TextFieldProps>;
    inviteCode?: PrimitiveOverrideProps<TextFieldProps>;
    isStoryJoined?: PrimitiveOverrideProps<SwitchFieldProps>;
    redirectUrl?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type NotificationUpdateFormProps = React.PropsWithChildren<{
    overrides?: NotificationUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    notification?: any;
    onSubmit?: (fields: NotificationUpdateFormInputValues) => NotificationUpdateFormInputValues;
    onSuccess?: (fields: NotificationUpdateFormInputValues) => void;
    onError?: (fields: NotificationUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: NotificationUpdateFormInputValues) => NotificationUpdateFormInputValues;
    onValidate?: NotificationUpdateFormValidationValues;
} & React.CSSProperties>;
export default function NotificationUpdateForm(props: NotificationUpdateFormProps): React.ReactElement;
