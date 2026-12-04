// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { generatePageMetadata } from './page-metadata';

generatePageMetadata().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
