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
export declare type PurchaseReceiptCreateFormInputValues = {
    userId?: string;
    platform?: string;
    receiptData?: string;
    transactionId?: string;
    originalTransactionId?: string;
    productId?: string;
    purchaseDate?: string;
    expiresDate?: string;
    isValid?: boolean;
    validationDate?: string;
};
export declare type PurchaseReceiptCreateFormValidationValues = {
    userId?: ValidationFunction<string>;
    platform?: ValidationFunction<string>;
    receiptData?: ValidationFunction<string>;
    transactionId?: ValidationFunction<string>;
    originalTransactionId?: ValidationFunction<string>;
    productId?: ValidationFunction<string>;
    purchaseDate?: ValidationFunction<string>;
    expiresDate?: ValidationFunction<string>;
    isValid?: ValidationFunction<boolean>;
    validationDate?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type PurchaseReceiptCreateFormOverridesProps = {
    PurchaseReceiptCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    userId?: PrimitiveOverrideProps<TextFieldProps>;
    platform?: PrimitiveOverrideProps<TextFieldProps>;
    receiptData?: PrimitiveOverrideProps<TextFieldProps>;
    transactionId?: PrimitiveOverrideProps<TextFieldProps>;
    originalTransactionId?: PrimitiveOverrideProps<TextFieldProps>;
    productId?: PrimitiveOverrideProps<TextFieldProps>;
    purchaseDate?: PrimitiveOverrideProps<TextFieldProps>;
    expiresDate?: PrimitiveOverrideProps<TextFieldProps>;
    isValid?: PrimitiveOverrideProps<SwitchFieldProps>;
    validationDate?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type PurchaseReceiptCreateFormProps = React.PropsWithChildren<{
    overrides?: PurchaseReceiptCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: PurchaseReceiptCreateFormInputValues) => PurchaseReceiptCreateFormInputValues;
    onSuccess?: (fields: PurchaseReceiptCreateFormInputValues) => void;
    onError?: (fields: PurchaseReceiptCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PurchaseReceiptCreateFormInputValues) => PurchaseReceiptCreateFormInputValues;
    onValidate?: PurchaseReceiptCreateFormValidationValues;
} & React.CSSProperties>;
export default function PurchaseReceiptCreateForm(props: PurchaseReceiptCreateFormProps): React.ReactElement;
