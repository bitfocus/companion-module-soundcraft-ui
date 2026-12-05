import type {
	CompanionInputFieldDropdown,
	CompanionInputFieldNumber,
	CompanionInputFieldTextInput,
	DropdownChoice,
	SomeCompanionActionInputField,
} from '@companion-module/base'
import { type ChannelType, Easings } from 'soundcraft-ui-connection'

/**
 * This file contains generic helpers for action/feedback creation
 * like reusable dropdown choices and pre-defined options
 */

/**
 * All possible fader types as dropdown choices
 */
export const FADER_TYPES: Record<ChannelType, DropdownChoice<string>> = {
	i: { id: 'i', label: 'Input' },
	l: { id: 'l', label: 'Line Input' },
	p: { id: 'p', label: 'Player' },
	f: { id: 'f', label: 'FX' },
	s: { id: 's', label: 'Sub Group' },
	a: { id: 'a', label: 'AUX Master' },
	v: { id: 'v', label: 'VCA' },
}

/**
 * Commonly used choice groups for dropdowns
 */
export const CHOICES = {
	mute: {
		choices: [
			{ id: 2, label: 'Toggle' },
			{ id: 1, label: 'Mute' },
			{ id: 0, label: 'Unmute' },
		],
		default: 2,
		disableAutoExpression: true,
	},

	onofftoggleDropdown: {
		choices: [
			{ id: 2, label: 'Toggle' },
			{ id: 1, label: 'On' },
			{ id: 0, label: 'Off' },
		],
		default: 2,
		disableAutoExpression: true,
	},

	onoffDropdown: {
		choices: [
			{ id: 1, label: 'On' },
			{ id: 0, label: 'Off' },
		],
		default: 1,
		disableAutoExpression: true,
	},

	masterChannelTypes: {
		choices: [FADER_TYPES.i, FADER_TYPES.l, FADER_TYPES.p, FADER_TYPES.f, FADER_TYPES.s, FADER_TYPES.a, FADER_TYPES.v],
		default: 'i',
		disableAutoExpression: true,
	},

	masterPannableChannelTypes: {
		choices: [FADER_TYPES.i, FADER_TYPES.l, FADER_TYPES.p, FADER_TYPES.f, FADER_TYPES.s],
		default: 'i',
		disableAutoExpression: true,
	},

	masterDelayableChannelTypes: {
		choices: [FADER_TYPES.i, FADER_TYPES.l, FADER_TYPES.a],
		default: 'i',
		disableAutoExpression: true,
	},

	auxChannelTypes: {
		choices: [FADER_TYPES.i, FADER_TYPES.l, FADER_TYPES.p, FADER_TYPES.f],
		default: 'i',
		disableAutoExpression: true,
	},

	fxChannelTypes: {
		choices: [FADER_TYPES.i, FADER_TYPES.l, FADER_TYPES.p, FADER_TYPES.s],
		default: 'i',
		disableAutoExpression: true,
	},

	matrixChannelTypes: {
		choices: [FADER_TYPES.a, FADER_TYPES.s, { id: 'm', label: 'Master' }],
		default: 'a',
		disableAutoExpression: true,
	},

	vuChannelTypes: {
		choices: [
			FADER_TYPES.i,
			FADER_TYPES.l,
			FADER_TYPES.p,
			FADER_TYPES.a,
			FADER_TYPES.f,
			FADER_TYPES.s,
			{ id: 'master', label: 'Master' },
		],
		default: 'i',
		disableAutoExpression: true,
	},
}

/**
 * Commonly used option fields
 */
export const OPTIONS = {
	masterChannelTypeDropdown: {
		type: 'dropdown',
		label: 'Channel Type',
		id: 'channelType',
		...CHOICES.masterChannelTypes,
	} satisfies CompanionInputFieldDropdown<'channelType'>,
	auxChannelTypeDropdown: {
		type: 'dropdown',
		label: 'Channel Type',
		id: 'channelType',
		...CHOICES.auxChannelTypes,
	} satisfies CompanionInputFieldDropdown<'channelType'>,
	fxChannelTypeDropdown: {
		type: 'dropdown',
		label: 'Channel Type',
		id: 'channelType',
		...CHOICES.fxChannelTypes,
	} satisfies CompanionInputFieldDropdown<'channelType'>,
	matrixChannelTypeDropdown: {
		type: 'dropdown',
		label: 'Source Type',
		id: 'channelType',
		...CHOICES.matrixChannelTypes,
	} satisfies CompanionInputFieldDropdown<'channelType'>,
	busNumberField: {
		type: 'number',
		label: 'Bus number',
		id: 'bus',
		min: 1,
		max: 10,
		default: 1,
	} satisfies CompanionInputFieldNumber<'bus'>,
	channelNumberField: {
		type: 'number',
		label: 'Channel number',
		id: 'channel',
		min: 1,
		max: 24,
		default: 1,
	} satisfies CompanionInputFieldNumber<'channel'>,
	matrixSourceNumberField: {
		type: 'number',
		label: 'Source number (ignored for Master)',
		id: 'channel',
		min: 1,
		max: 10,
		default: 1,
	} satisfies CompanionInputFieldNumber<'channel'>,
	hwChannelNumberField: {
		type: 'number',
		label: 'HW Channel number',
		id: 'hwchannel',
		min: 1,
		max: 20,
		default: 1,
	} satisfies CompanionInputFieldNumber<'hwchannel'>,
	muteDropdown: {
		type: 'dropdown',
		label: 'Mute',
		id: 'mute',
		...CHOICES.mute,
	} satisfies CompanionInputFieldDropdown<'mute'>,
	muteGroupDropdown: {
		type: 'dropdown',
		label: 'Group',
		id: 'group',
		choices: [
			{ id: 1, label: 'MUTE Group 1' },
			{ id: 2, label: 'MUTE Group 2' },
			{ id: 3, label: 'MUTE Group 3' },
			{ id: 4, label: 'MUTE Group 4' },
			{ id: 5, label: 'MUTE Group 5' },
			{ id: 6, label: 'MUTE Group 6' },
			{ id: 'all', label: 'MUTE ALL' },
			{ id: 'fx', label: 'MUTE FX' },
		],
		default: 1,
		disableAutoExpression: true,
	} satisfies CompanionInputFieldDropdown<'group'>,
	soloDropdown: {
		type: 'dropdown',
		label: 'Solo',
		id: 'solo',
		...CHOICES.onofftoggleDropdown,
	} satisfies CompanionInputFieldDropdown<'solo'>,
	faderValuesSlider: {
		type: 'number',
		label: 'Fader Level dB (-100 = -∞)',
		id: 'value',
		range: true,
		default: 0,
		step: 0.1,
		min: -100,
		max: 10,
	} satisfies CompanionInputFieldNumber<'value'>,
	faderValuesSliderPct: {
		type: 'number',
		label: 'Fader Level %',
		id: 'value',
		range: true,
		default: 0,
		step: 0.1,
		min: 0,
		max: 100,
	} satisfies CompanionInputFieldNumber<'value'>,
	faderLevelUnitDropdown: {
		type: 'dropdown',
		label: 'Unit',
		id: 'unit',
		choices: [
			{ id: 'db', label: 'dB (-100 = -∞)' },
			{ id: 'pct', label: '%' },
		],
		default: 'db',
		disableAutoExpression: true,
	} satisfies CompanionInputFieldDropdown<'unit'>,
	prepostDropdown: {
		type: 'dropdown',
		label: 'PRE/POST',
		id: 'post',
		choices: [
			{ id: 0, label: 'PRE' },
			{ id: 1, label: 'POST' },
			{ id: 2, label: 'Toggle' },
		],
		default: 2,
		disableAutoExpression: true,
	} satisfies CompanionInputFieldDropdown<'post'>,
	easingsDropdown: {
		type: 'dropdown',
		label: 'Easing',
		id: 'easing',
		choices: [
			{ id: Easings.Linear, label: 'Linear/None' },
			{ id: Easings.EaseIn, label: 'Ease In' },
			{ id: Easings.EaseOut, label: 'Ease Out' },
			{ id: Easings.EaseInOut, label: 'Ease In Out' },
		],
		default: Easings.Linear,
		disableAutoExpression: true,
	} satisfies CompanionInputFieldDropdown<'easing'>,
	fadeTimeField: {
		type: 'number',
		label: 'Fade time (ms)',
		id: 'fadeTime',
		min: 100,
		max: 60000,
		default: 2000,
	} satisfies CompanionInputFieldNumber<'fadeTime'>,
	faderChangeField: {
		type: 'number',
		label: 'Change value (dB)',
		id: 'value',
		min: -100,
		max: 100,
		default: 3,
	} satisfies CompanionInputFieldNumber<'value'>,
	faderChangeFieldPct: {
		type: 'number',
		label: 'Change value (%)',
		id: 'value',
		min: -100,
		max: 100,
		default: 1,
	} satisfies CompanionInputFieldNumber<'value'>,
	volumeBusesDropdown: {
		type: 'dropdown',
		label: 'Bus',
		id: 'bus',
		choices: [
			{ id: 'solo', label: 'SOLO' },
			{ id: 'hp1', label: 'Headphone 1' },
			{ id: 'hp2', label: 'Headphone 2' },
		],
		default: 'solo',
		disableAutoExpression: true,
	} satisfies CompanionInputFieldDropdown<'bus'>,
	masterDelayDropdown: {
		type: 'dropdown',
		label: 'Delay side',
		id: 'side',
		choices: [
			{ id: 'both', label: 'Left and right' },
			{ id: 'left', label: 'Left' },
			{ id: 'right', label: 'Right' },
		],
		default: 'both',
		disableAutoExpression: true,
	} satisfies CompanionInputFieldDropdown<'side'>,
	delayTimeField: (min: number, max: number): CompanionInputFieldNumber<'time'> => {
		return {
			type: 'number',
			label: 'Delay time (ms)',
			id: 'time',
			min,
			max,
			default: 0,
		}
	},
	panValueSlider: {
		type: 'number',
		label: 'Pan (L = -100, Center = 0, R = 100)',
		id: 'value',
		range: true,
		default: 0,
		step: 1,
		min: -100,
		max: 100,
	} satisfies CompanionInputFieldNumber<'value'>,
	panChangeField: {
		type: 'number',
		label: 'Change value',
		id: 'value',
		min: -200,
		max: 200,
		default: 10,
	} satisfies CompanionInputFieldNumber<'value'>,
	stateKeyField: {
		type: 'textinput',
		label: 'State Key',
		id: 'key',
		default: '',
		minLength: 1,
	} satisfies CompanionInputFieldTextInput<'key'>,
	vuChannelTypeDropdown: {
		type: 'dropdown',
		label: 'Channel Type',
		id: 'channelType',
		...CHOICES.vuChannelTypes,
	} satisfies CompanionInputFieldDropdown<'channelType'>,
	vuPointDropdown: {
		type: 'dropdown',
		label: 'Metering point',
		id: 'point',
		choices: [
			{ id: 'post', label: 'Post' },
			{ id: 'postfader', label: 'Post-fader' },
		],
		default: 'postfader',
		disableAutoExpression: true,
	} satisfies CompanionInputFieldDropdown<'point'>,
	vuSideDropdown: {
		type: 'dropdown',
		label: 'Side (L/R, stereo channels only)',
		id: 'side',
		choices: [
			{ id: 'left', label: 'Left' },
			{ id: 'right', label: 'Right' },
		],
		default: 'left',
	} satisfies CompanionInputFieldDropdown<'side'>,
}

/**
 * Commonly used combinations of option fields
 */
export const OPTION_SETS = {
	masterChannel: [OPTIONS.masterChannelTypeDropdown, OPTIONS.channelNumberField],
	auxChannel: [OPTIONS.busNumberField, OPTIONS.auxChannelTypeDropdown, OPTIONS.channelNumberField],
	fxChannel: [OPTIONS.busNumberField, OPTIONS.fxChannelTypeDropdown, OPTIONS.channelNumberField],
	matrixChannel: [OPTIONS.busNumberField, OPTIONS.matrixChannelTypeDropdown, OPTIONS.matrixSourceNumberField],
	vuMeter: [OPTIONS.vuChannelTypeDropdown, OPTIONS.channelNumberField, OPTIONS.vuPointDropdown, OPTIONS.vuSideDropdown],
	fadeTransition: [OPTIONS.faderValuesSlider, OPTIONS.fadeTimeField, OPTIONS.easingsDropdown],
	delayableMasterChannel: (
		min: number,
		max: number,
	): SomeCompanionActionInputField<'channelType' | 'channel' | 'time'>[] => [
		{
			type: 'dropdown',
			label: 'Channel Type',
			id: 'channelType',
			...CHOICES.masterDelayableChannelTypes,
		} satisfies CompanionInputFieldDropdown<'channelType'>,
		OPTIONS.channelNumberField,
		OPTIONS.delayTimeField(min, max),
	],
	pannableMasterChannel: [
		{
			type: 'dropdown',
			label: 'Channel Type',
			id: 'channelType',
			...CHOICES.masterPannableChannelTypes,
		} satisfies CompanionInputFieldDropdown<'channelType'>,
		OPTIONS.channelNumberField,
	],
	multiTrackMasterChannel: [
		{
			type: 'dropdown',
			label: 'Channel Type',
			id: 'channelType',
			choices: [FADER_TYPES.i, FADER_TYPES.l],
			default: 'i',
			disableAutoExpression: true,
		} satisfies CompanionInputFieldDropdown<'channelType'>,
		OPTIONS.channelNumberField,
	],
}
