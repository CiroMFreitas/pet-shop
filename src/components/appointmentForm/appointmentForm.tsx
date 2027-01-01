"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PawPrint, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Field, FieldError, FieldLabel, FieldSet } from "../ui/field";
import { Input } from "../ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";
import { Textarea } from "../ui/textarea";

const appointmentFormSchema = z.object({
    tutorName: z.string().min(3, "O nome do tutor é obrigatório"),
    petName: z.string().min(3, "O nome do pet é obrigatório"),
    phone: z.string().min(11, "O telefone é obrigatório"),
    description: z.string().min(3, "A descrição é obrigatória")
});

type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

export function AppointmentForm() {
    const form = useForm<AppointmentFormValues>({
        resolver: zodResolver(appointmentFormSchema),
        defaultValues: {
            tutorName: "",
            petName: "",
            phone: "",
            description: ""
        }
    });

    const onSubmit = (data: AppointmentFormValues) => {
        console.log(data);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="brand">Novo Agendamento</Button>
            </DialogTrigger>

            <DialogContent variant="appointment" overlayVariant="blurred" showCloseButton={true}>
                <DialogHeader>
                    <DialogTitle size="modal">Agende um atendimento</DialogTitle>
                </DialogHeader>

                <DialogDescription size="modal">
                    Preencha os dados do cliente para realizar o agendamento.
                </DialogDescription>

                <FieldSet {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <Field>
                            <FieldLabel htmlFor="tutorName">Nome do tutor</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon>
                                    <User className="size-5 text-content-brand" />
                                </InputGroupAddon>
                                <InputGroupInput
                                    id="tutorName"
                                    placeholder="Helena Souza"
                                    aria-invalid={!!form.formState.errors.tutorName}
                                    {...form.register('tutorName')}
                                />
                            </InputGroup>
                            <FieldError
                                errors={
                                    form.formState.errors.tutorName
                                        ? [form.formState.errors.tutorName]
                                        : []
                                }
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="petName">Nome do pet</FieldLabel>
                            <InputGroup>
                                <InputGroupAddon>
                                    <PawPrint className="size-5 text-content-brand" />
                                </InputGroupAddon>
                                <InputGroupInput
                                    id="petName"
                                    placeholder="Cheddar"
                                    aria-invalid={!!form.formState.errors.petName}
                                    {...form.register('petName')}
                                />
                            </InputGroup>
                            <FieldError
                                errors={
                                    form.formState.errors.petName
                                        ? [form.formState.errors.petName]
                                        : []
                                }
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="phone">Telefone</FieldLabel>
                            <Input
                                id="phone"
                                placeholder="(00) 00000-0000"
                                aria-invalid={!!form.formState.errors.phone}
                                {...form.register('phone')}
                            />
                            <FieldError errors={form.formState.errors.phone ? [form.formState.errors.phone] : []} />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="description">Descrição do serviço</FieldLabel>
                            <Textarea
                                id="description"
                                placeholder="Banho e tosa"
                                aria-invalid={!!form.formState.errors.description}
                                {...form.register('description')}
                                className="resize-none"
                            />
                            <FieldError
                                errors={
                                    form.formState.errors.description
                                        ? [form.formState.errors.description]
                                        : []
                                }
                            />
                        </Field>

                        <Button variant="brand" type="submit" className="mt-2 self-end">Agendar</Button>
                    </form>
                </FieldSet>
            </DialogContent>
        </Dialog>
    );
}