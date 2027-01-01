"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { format, setHours, setMinutes, startOfToday } from "date-fns";
import { CalendarIcon, ChevronDownIcon, PawPrint, Phone, User } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { IMaskInput } from "react-imask";
import { z } from "zod";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Field, FieldError, FieldLabel, FieldSet } from "../ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Textarea } from "../ui/textarea";

const appointmentFormSchema = z.object({
    tutorName: z.string().min(3, "O nome do tutor é obrigatório"),
    petName: z.string().min(3, "O nome do pet é obrigatório"),
    phone: z.string().min(11, "O telefone é obrigatório"),
    description: z.string().min(3, "A descrição é obrigatória"),
    scheduleAt: z.date({
        error: "A data do agendamento é obrigatória"
    }).min(startOfToday(), {
        message: "A data não pode ser no passado"
    }),
    time: z.string().min(1, "A hora é obrigatória")
}).refine((data) => {
    const [hour, minute] = data.time.split(":")
    const scheduleDateTime = setMinutes(setHours(data.scheduleAt, Number(hour)), Number(minute));

    return scheduleDateTime > new Date();
}, {
    path: ["time"],
    error: "O horário não pode ser no passado"
});

type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

export function AppointmentForm() {
    const form = useForm<AppointmentFormValues>({
        resolver: zodResolver(appointmentFormSchema),
        defaultValues: {
            tutorName: "",
            petName: "",
            phone: "",
            description: "",
            scheduleAt: undefined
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

                            <div className="relative">
                                <Phone className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-content-brand" />

                                <Controller
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (

                                        <IMaskInput
                                            placeholder="(99) 99999-9999"
                                            mask="(00) 00000-0000"
                                            className="pl-10 flex h-12 w-full rounded-md border border-border-primary bg-background-tertiary px-3 py-2 text-sm text-content-primary ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-content-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 focus-visible:ring-border-brand disabled:cursor-not-allowed disabled:opacity-50 hover:border-border-secondary focus:border-border-brand focus-visible:border-border-brand aria-invalid:ring-destructive/20 aria-invalid:border-destructive"
                                            {...field}
                                        />
                                    )}
                                />
                            </div>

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

                        <Field className="flex flex-col">
                            <FieldLabel htmlFor="scheduleAt">Data</FieldLabel>

                            <Controller
                                control={form.control}
                                name="scheduleAt"
                                render={({ field }) => (
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                id="scheduleAt"
                                                type="button"
                                                variant="outline"
                                                className={cn(
                                                    'w-full justify-between text-left font-normal bg-background-tertiary border-border-primary text-content-primary hover:bg-background-tertiary hover:border-border-secondary hover:text-content-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-border-brand focus:border-border-brand focus-visible:border-border-brand',
                                                    !field.value && 'text-content-secondary'
                                                )}
                                            >
                                                <div className="relative flex items-center gap-2">
                                                    <CalendarIcon className="pointer-events-none size-5 text-content-brand" />

                                                    {field.value ? (
                                                        format(field.value, 'dd/MM/yyyy')
                                                    ) : (
                                                        <span>Selecione uma data</span>
                                                    )}
                                                </div>

                                                <ChevronDownIcon className="size-5 text-content-secondary" />
                                            </Button>
                                        </PopoverTrigger>

                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                disabled={(date) => date < startOfToday()}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                )}
                            />

                            <FieldError
                                errors={
                                    form.formState.errors.scheduleAt
                                        ? [form.formState.errors.scheduleAt]
                                        : []
                                }
                            />
                        </Field>

                        <Field className="flex flex-col">
                            <FieldLabel htmlFor="scheduleAt">Data</FieldLabel>

                            <Controller
                                control={form.control}
                                name="scheduleAt"
                                render={({ field }) => (
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                id="scheduleAt"
                                                type="button"
                                                variant="outline"
                                                className={cn(
                                                    'w-full justify-between text-left font-normal bg-background-tertiary border-border-primary text-content-primary hover:bg-background-tertiary hover:border-border-secondary hover:text-content-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-border-brand focus:border-border-brand focus-visible:border-border-brand',
                                                    !field.value && 'text-content-secondary'
                                                )}
                                            >
                                                <div className="relative flex items-center gap-2">
                                                    <CalendarIcon className="pointer-events-none size-5 text-content-brand" />

                                                    {field.value ? (
                                                        format(field.value, 'dd/MM/yyyy')
                                                    ) : (
                                                        <span>Selecione uma data</span>
                                                    )}
                                                </div>

                                                <ChevronDownIcon className="size-5 text-content-secondary" />
                                            </Button>
                                        </PopoverTrigger>

                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                disabled={(date) => date < startOfToday()}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                )}
                            />

                            <FieldError
                                errors={
                                    form.formState.errors.scheduleAt
                                        ? [form.formState.errors.scheduleAt]
                                        : []
                                }
                            />
                        </Field>

                        <Button variant="brand" type="submit" className="mt-2 self-end">Salvar</Button>
                    </form>
                </FieldSet>
            </DialogContent>
        </Dialog>
    );
}

function generateTimeOptions() {
    const times = [];

    for (let hour = 9; hour <= 21; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            if (hour === 21 && minute > 0) break;

            const timeString = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
            times.push(timeString);
        }
    }

    return times;
}

const TIME_OPTIONS = generateTimeOptions();