import { AppointmentForm } from "@/components/appointmentForm";
import { PeriodSection } from "@/components/period-section";
import { APPOINTMENTS, groupAppointmentsByPeriod } from "@/utils";

export default function Home() {
	const periods = groupAppointmentsByPeriod(APPOINTMENTS);

	return (
		<div className="bg-background-primary p-6">
			<div className="flex items-center justify-between mb-8">
				<div>
					<h1 className="text-title-size text-content-primary mb-2">
						Sua Agenda
					</h1>

					<p className="text-paragraph-medium-size text-content-secondary">
						Aqui você pode ver todos os clientes e serviços agendados para hoje.
					</p>
				</div>
			</div>

			<div className="pb-24 md:pb-0">
				{periods.map((period, index) => (
					<PeriodSection key={index} period={period} />
				))}
			</div>

			<div>
				<AppointmentForm />
			</div>
		</div>
	);
}
