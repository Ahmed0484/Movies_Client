import type { SubmitHandler } from "react-hook-form";
import type ActorCreation from "../models/ActorCreation";
import ActorForm from "./ActorForm";
import { useNavigate } from "react-router";
import { useState } from "react";
import apiClient from "../../../api/apiClient";
import extractErrors from "../../../utils/extractErrors";
import type { AxiosError } from "axios";

export default function CreateActor() {
    const navigate = useNavigate();
    const [errors, setErrors] = useState<string[]>([]);
    const onSubmit: SubmitHandler<ActorCreation> = async (data) => {
        try {
            await apiClient.postForm('/actors', data);
            navigate('/actors');
        } catch (err) {
            const errors = extractErrors(err as AxiosError);
            setErrors(errors);
        }
    }

    return (
        <>
            <h3>Create Actor</h3>
            <ActorForm onSubmit={onSubmit} errors={errors}/>
        </>
    )
}