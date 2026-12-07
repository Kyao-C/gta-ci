import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { InquiryService, NOT_CONNECTED_MESSAGE } from './inquiry.service';

describe('InquiryService', () => {
  it('refuse d’envoyer une demande tant qu’aucun backend n’est connecté', async () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    const service = TestBed.inject(InquiryService);

    await expect(firstValueFrom(service.submitContact({} as never))).rejects.toThrow(
      NOT_CONNECTED_MESSAGE,
    );
  });
});
