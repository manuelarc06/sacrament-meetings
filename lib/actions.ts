
'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { auth, signIn } from '@/auth';
import { AuthError } from 'next-auth';

import {
    MeetingFormSchema,
    type State,
} from '@/lib/meeting-schema';

import {
    addMeeting,
    updateMeeting as updateMeetingInDB,
    deleteMeeting as deleteMeetingInDB,
} from '@/lib/meetings-db';

import type { MeetingType } from '@/lib/types';

// Verify administrator session
async function requireAdminSession() {
    const session = await auth();

    if (!session?.user) {
        redirect('/login');
    }

    return session;
}

// Authenticate administrator
export async function authenticate(
    _prevState: string | undefined,
    formData: FormData
): Promise<string | undefined> {
    try {
        await signIn('credentials', {
            email: formData.get('email'),
            password: formData.get('password'),
            redirectTo: '/meetings',
        });
    } catch (error) {
        if (error instanceof AuthError) {
            if (error.type === 'CredentialsSignin') {
                return 'Invalid email or password.';
            }

            return 'Something went wrong. Please try again.';
        }

        throw error;
    }
}

// Read and validate FormData
function getFormValues(formData: FormData) {
    return {
        date: formData.get('date'),
        meetingType: formData.get('meetingType'),
        presiding: formData.get('presiding'),
        conducting: formData.get('conducting'),
        announcements: formData.get('announcements'),
        openingHymnNumber: formData.get('openingHymnNumber'),
        openingHymnTitle: formData.get('openingHymnTitle'),
        openingPrayer: formData.get('openingPrayer'),
        wardBusiness: formData.get('wardBusiness'),
        stakeBusiness: formData.get('stakeBusiness') === 'on',
        sacramentHymnNumber: formData.get('sacramentHymnNumber'),
        sacramentHymnTitle: formData.get('sacramentHymnTitle'),
        speakerName: formData.get('speakerName'),
        speakerTopic: formData.get('speakerTopic'),
        speakerType: formData.get('speakerType'),
        closingHymnNumber: formData.get('closingHymnNumber'),
        closingHymnTitle: formData.get('closingHymnTitle'),
        closingPrayer: formData.get('closingPrayer'),
    };
}

// Create meeting
export async function createMeeting(
    _prevState: State,
    formData: FormData
): Promise<State> {
    await requireAdminSession();

    const validatedFields = MeetingFormSchema.safeParse(
        getFormValues(formData)
    );

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Please correct the errors below.',
        };
    }

    const data = validatedFields.data;

    try {
        await addMeeting({
            date: data.date,
            meetingType: data.meetingType as MeetingType,
            presiding: data.presiding,
            conducting: data.conducting,

            announcements: (data.announcements ?? '')
                .split('\n')
                .map((item) => item.trim())
                .filter(Boolean),

            openingHymn: {
                number: data.openingHymnNumber,
                title: data.openingHymnTitle,
            },

            openingPrayer: data.openingPrayer,

            wardBusiness: (data.wardBusiness ?? '')
                .split('\n')
                .map((description) => description.trim())
                .filter(Boolean)
                .map((description) => ({ description })),

            stakeBusiness: data.stakeBusiness,

            sacramentHymn: {
                number: data.sacramentHymnNumber,
                title: data.sacramentHymnTitle,
            },

            speakers: [
                {
                    name: data.speakerName,
                    topic: data.speakerTopic,
                    type: data.speakerType,
                },
            ],

            closingHymn: {
                number: data.closingHymnNumber,
                title: data.closingHymnTitle,
            },

            closingPrayer: data.closingPrayer,
        });
    } catch (error) {
        console.error('Error creating meeting:', error);
        throw new Error(
            'Failed to create meeting. Please try again later.'
        );
    }

    revalidatePath('/meetings');
    redirect('/meetings');
}

// Update meeting
export async function updateMeeting(
    id: number,
    _prevState: State,
    formData: FormData
): Promise<State> {
    await requireAdminSession();

    const validatedFields = MeetingFormSchema.safeParse(
        getFormValues(formData)
    );

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Please correct the errors below.',
        };
    }

    const data = validatedFields.data;

    try {
        const updatedMeeting = await updateMeetingInDB(id, {
            date: data.date,
            meetingType: data.meetingType as MeetingType,
            presiding: data.presiding,
            conducting: data.conducting,

            announcements: (data.announcements ?? '')
                .split('\n')
                .map((item) => item.trim())
                .filter(Boolean),

            openingHymn: {
                number: data.openingHymnNumber,
                title: data.openingHymnTitle,
            },

            openingPrayer: data.openingPrayer,

            wardBusiness: (data.wardBusiness ?? '')
                .split('\n')
                .map((description) => description.trim())
                .filter(Boolean)
                .map((description) => ({ description })),

            stakeBusiness: data.stakeBusiness,

            sacramentHymn: {
                number: data.sacramentHymnNumber,
                title: data.sacramentHymnTitle,
            },

            speakers: [
                {
                    name: data.speakerName,
                    topic: data.speakerTopic,
                    type: data.speakerType,
                },
            ],

            closingHymn: {
                number: data.closingHymnNumber,
                title: data.closingHymnTitle,
            },

            closingPrayer: data.closingPrayer,
        });

        if (!updatedMeeting) {
            throw new Error('Meeting not found.');
        }
    } catch (error) {
        console.error('Error updating meeting:', error);
        throw new Error(
            'Failed to update meeting. Please try again later.'
        );
    }

    revalidatePath('/meetings');
    revalidatePath(`/meetings/${id}`);
    redirect('/meetings');
}

// Delete meeting
export async function deleteMeeting(id: number): Promise<void> {
    await requireAdminSession();

    try {
        const deleted = await deleteMeetingInDB(id);

        if (!deleted) {
            throw new Error('Meeting not found.');
        }
    } catch (error) {
        console.error('Error deleting meeting:', error);
        throw new Error(
            'Failed to delete meeting. Please try again later.'
        );
    }

    revalidatePath('/meetings');
    redirect('/meetings');
}
