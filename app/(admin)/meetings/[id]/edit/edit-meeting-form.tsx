
'use client';

import { useActionState } from 'react';
import { updateMeeting } from '@/lib/actions';
import { initialState } from '@/lib/meeting-schema';
import type { SacramentMeeting } from '@/lib/types';

interface EditMeetingFormProps {
    meeting: SacramentMeeting;
}

function FieldError({
    id,
    errors,
}: {
    id: string;
    errors?: string[];
}) {
    return (
        <div id={`${id}-error`} aria-live="polite" aria-atomic="true">
            {errors?.map((error) => (
                <p key={error} className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            ))}
        </div>
    );
}

const inputClass =
    'mt-1 block w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700';

const labelClass = 'block text-sm font-semibold text-stone-700';

export default function EditMeetingForm({
    meeting,
}: EditMeetingFormProps) {
    const updateMeetingWithId = updateMeeting.bind(null, meeting.id);

    const [state, formAction, isPending] = useActionState(
        updateMeetingWithId,
        initialState
    );

    const firstSpeaker = meeting.speakers[0];

    return (
        <form action={formAction} className="space-y-6">

            <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-6">
                <h2 className="text-xl font-bold text-stone-900">
                    Meeting Information
                </h2>

                <div>
                    <label htmlFor="date" className={labelClass}>
                        Meeting Date
                    </label>
                    <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        defaultValue={meeting.date}
                        className={inputClass}
                        aria-describedby="date-error"
                    />
                    <FieldError id="date" errors={state.errors?.date} />
                </div>

                <div>
                    <label htmlFor="meetingType" className={labelClass}>
                        Meeting Type
                    </label>
                    <select
                        id="meetingType"
                        name="meetingType"
                        required
                        defaultValue={meeting.meetingType}
                        className={inputClass}
                        aria-describedby="meetingType-error"
                    >
                        <option value="testimony">Testimony Meeting</option>
                        <option value="regular">Regular Meeting</option>
                        <option value="stake">Stake Meeting</option>
                        <option value="general">General Meeting</option>
                        <option value="special">Special Meeting</option>
                    </select>
                    <FieldError id="meetingType" errors={state.errors?.meetingType} />
                </div>

                <div>
                    <label htmlFor="presiding" className={labelClass}>
                        Presiding
                    </label>
                    <input
                        id="presiding"
                        name="presiding"
                        required
                        defaultValue={meeting.presiding}
                        className={inputClass}
                        aria-describedby="presiding-error"
                    />
                    <FieldError id="presiding" errors={state.errors?.presiding} />
                </div>

                <div>
                    <label htmlFor="conducting" className={labelClass}>
                        Conducting
                    </label>
                    <input
                        id="conducting"
                        name="conducting"
                        required
                        defaultValue={meeting.conducting}
                        className={inputClass}
                        aria-describedby="conducting-error"
                    />
                    <FieldError id="conducting" errors={state.errors?.conducting} />
                </div>

                <div>
                    <label htmlFor="announcements" className={labelClass}>
                        Announcements (one per line)
                    </label>
                    <textarea
                        id="announcements"
                        name="announcements"
                        rows={3}
                        defaultValue={(meeting.announcements ?? []).join('\n')}
                        className={inputClass}
                        aria-describedby="announcements-error"
                    />
                    <FieldError id="announcements" errors={state.errors?.announcements} />
                </div>
            </section>

            <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-6">
                <h2 className="text-xl font-bold text-stone-900">
                    Opening
                </h2>

                <div>
                    <label htmlFor="openingHymnNumber" className={labelClass}>
                        Opening Hymn Number
                    </label>
                    <input
                        id="openingHymnNumber"
                        name="openingHymnNumber"
                        type="number"
                        min="1"
                        required
                        defaultValue={meeting.openingHymn.number}
                        className={inputClass}
                        aria-describedby="openingHymnNumber-error"
                    />
                    <FieldError id="openingHymnNumber" errors={state.errors?.openingHymnNumber} />
                </div>

                <div>
                    <label htmlFor="openingHymnTitle" className={labelClass}>
                        Opening Hymn Title
                    </label>
                    <input
                        id="openingHymnTitle"
                        name="openingHymnTitle"
                        required
                        defaultValue={meeting.openingHymn.title}
                        className={inputClass}
                        aria-describedby="openingHymnTitle-error"
                    />
                    <FieldError id="openingHymnTitle" errors={state.errors?.openingHymnTitle} />
                </div>

                <div>
                    <label htmlFor="openingPrayer" className={labelClass}>
                        Opening Prayer
                    </label>
                    <input
                        id="openingPrayer"
                        name="openingPrayer"
                        required
                        defaultValue={meeting.openingPrayer}
                        className={inputClass}
                        aria-describedby="openingPrayer-error"
                    />
                    <FieldError id="openingPrayer" errors={state.errors?.openingPrayer} />
                </div>
            </section>

            <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-6">
                <h2 className="text-xl font-bold text-stone-900">
                    Ward and Stake Business
                </h2>

                <div>
                    <label htmlFor="wardBusiness" className={labelClass}>
                        Ward Business (one item per line)
                    </label>
                    <textarea
                        id="wardBusiness"
                        name="wardBusiness"
                        rows={3}
                        defaultValue={meeting.wardBusiness
                            .map((item) => item.description)
                            .join('\n')}
                        className={inputClass}
                        aria-describedby="wardBusiness-error"
                    />
                    <FieldError id="wardBusiness" errors={state.errors?.wardBusiness} />
                </div>

                <div className="flex items-center gap-3">
                    <input
                        id="stakeBusiness"
                        name="stakeBusiness"
                        type="checkbox"
                        defaultChecked={meeting.stakeBusiness}
                        className="h-4 w-4 accent-amber-700"
                    />
                    <label htmlFor="stakeBusiness" className={labelClass}>
                        Stake business will be discussed
                    </label>
                </div>
            </section>

            <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-6">
                <h2 className="text-xl font-bold text-stone-900">
                    Sacrament
                </h2>

                <div>
                    <label htmlFor="sacramentHymnNumber" className={labelClass}>
                        Sacrament Hymn Number
                    </label>
                    <input
                        id="sacramentHymnNumber"
                        name="sacramentHymnNumber"
                        type="number"
                        min="1"
                        required
                        defaultValue={meeting.sacramentHymn.number}
                        className={inputClass}
                        aria-describedby="sacramentHymnNumber-error"
                    />
                    <FieldError id="sacramentHymnNumber" errors={state.errors?.sacramentHymnNumber} />
                </div>

                <div>
                    <label htmlFor="sacramentHymnTitle" className={labelClass}>
                        Sacrament Hymn Title
                    </label>
                    <input
                        id="sacramentHymnTitle"
                        name="sacramentHymnTitle"
                        required
                        defaultValue={meeting.sacramentHymn.title}
                        className={inputClass}
                        aria-describedby="sacramentHymnTitle-error"
                    />
                    <FieldError id="sacramentHymnTitle" errors={state.errors?.sacramentHymnTitle} />
                </div>
            </section>

            <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-6">
                <h2 className="text-xl font-bold text-stone-900">
                    Speaker or Musical Number
                </h2>

                <div>
                    <label htmlFor="speakerName" className={labelClass}>
                        Speaker or Participant Name
                    </label>
                    <input
                        id="speakerName"
                        name="speakerName"
                        required
                        defaultValue={firstSpeaker?.name ?? ''}
                        className={inputClass}
                        aria-describedby="speakerName-error"
                    />
                    <FieldError id="speakerName" errors={state.errors?.speakerName} />
                </div>

                <div>
                    <label htmlFor="speakerTopic" className={labelClass}>
                        Topic or Musical Number Description
                    </label>
                    <input
                        id="speakerTopic"
                        name="speakerTopic"
                        required
                        defaultValue={firstSpeaker?.topic ?? ''}
                        className={inputClass}
                        aria-describedby="speakerTopic-error"
                    />
                    <FieldError id="speakerTopic" errors={state.errors?.speakerTopic} />
                </div>

                <div>
                    <label htmlFor="speakerType" className={labelClass}>
                        Participant Type
                    </label>
                    <select
                        id="speakerType"
                        name="speakerType"
                        defaultValue={firstSpeaker?.type ?? 'speaker'}
                        className={inputClass}
                        aria-describedby="speakerType-error"
                    >
                        <option value="speaker">Speaker</option>
                        <option value="musical-number">Musical Number</option>
                    </select>
                    <FieldError id="speakerType" errors={state.errors?.speakerType} />
                </div>
            </section>

            <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-6">
                <h2 className="text-xl font-bold text-stone-900">
                    Closing
                </h2>

                <div>
                    <label htmlFor="closingHymnNumber" className={labelClass}>
                        Closing Hymn Number
                    </label>
                    <input
                        id="closingHymnNumber"
                        name="closingHymnNumber"
                        type="number"
                        min="1"
                        required
                        defaultValue={meeting.closingHymn.number}
                        className={inputClass}
                        aria-describedby="closingHymnNumber-error"
                    />
                    <FieldError id="closingHymnNumber" errors={state.errors?.closingHymnNumber} />
                </div>

                <div>
                    <label htmlFor="closingHymnTitle" className={labelClass}>
                        Closing Hymn Title
                    </label>
                    <input
                        id="closingHymnTitle"
                        name="closingHymnTitle"
                        required
                        defaultValue={meeting.closingHymn.title}
                        className={inputClass}
                        aria-describedby="closingHymnTitle-error"
                    />
                    <FieldError id="closingHymnTitle" errors={state.errors?.closingHymnTitle} />
                </div>

                <div>
                    <label htmlFor="closingPrayer" className={labelClass}>
                        Closing Prayer
                    </label>
                    <input
                        id="closingPrayer"
                        name="closingPrayer"
                        required
                        defaultValue={meeting.closingPrayer}
                        className={inputClass}
                        aria-describedby="closingPrayer-error"
                    />
                    <FieldError id="closingPrayer" errors={state.errors?.closingPrayer} />
                </div>
            </section>

            {state.message && (
                <p role="alert" className="text-sm text-red-600">
                    {state.message}
                </p>
            )}

            <button
                type="submit"
                disabled={isPending}
                className="rounded-lg bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? 'Updating Meeting...' : 'Update Meeting'}
            </button>
        </form>
    );
}
