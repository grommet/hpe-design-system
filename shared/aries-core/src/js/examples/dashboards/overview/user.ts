// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import type { User } from '../../../patterns/navigation/GlobalHeader';
import { defaultUser as sharedDefaultUser } from '../../shared/defaultUser';

export const defaultUser: User = {
  ...sharedDefaultUser,
  image: '/images/avatar.png',
};
