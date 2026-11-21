
import { z } from 'zod';

export const MeetingFormSchema = z.object({
    date: z.iso.date('Please enter a valid meeting date.'),

    meetingType: z.enum([
        'testimony',
        'regular',
        'stake',
        'general',
        'special',
    ], {
        error: 'Please select a meeting type.',
    }),

    presiding: z.string().trim().min(2, 'Enter the presiding person.'),
    conducting: z.string().trim().min(2, 'Enter the conducting person.'),

    announcements: z.string().optional(),

    openingHymnNumber: z.coerce
        .number()
        .int('Enter a whole hymn number.')
        .positive('Hymn number must be greater than zero.'),

    openingHymnTitle: z.string().trim().min(2, 'Enter the opening hymn title.'),
    openingPrayer: z.string().trim().min(2, 'Enter the opening prayer person.'),

    wardBusiness: z.string().optional(),
    stakeBusiness: z.boolean(),

    sacramentHymnNumber: z.coerce
        .number()
        .int('Enter a whole hymn number.')
        .positive('Hymn number must be greater than zero.'),

    sacramentHymnTitle: z.string().trim().min(2, 'Enter the sacrament hymn title.'),

    speakerName: z.string().trim().min(2, 'Enter the speaker name.'),
    speakerTopic: z.string().trim().min(2, 'Enter the speaker topic.'),

    speakerType: z.enum(['speaker', 'musical-number']),

    closingHymnNumber: z.coerce
        .number()
        .int('Enter a whole hymn number.')
        .positive('Hymn number must be greater than zero.'),

    closingHymnTitle: z.string().trim().min(2, 'Enter the closing hymn title.'),
    closingPrayer: z.string().trim().min(2, 'Enter the closing prayer person.'),
});

export type State = {
    errors?: Partial<
        Record<keyof z.infer<typeof MeetingFormSchema>, string[]>
    >;
    message?: string | null;
};

export const initialState: State = {
    errors: {},
    message: null,
};
