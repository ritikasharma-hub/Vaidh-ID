// Mock Government Issuer APIs
// Simulates government databases for document verification

export interface IssuerAPI {
    name: string;
    endpoint: string;
    verifyDocument: (documentNumber: string) => Promise<IssuerResponse>;
}

export interface IssuerResponse {
    success: boolean;
    verified: boolean;
    data?: {
        type: string;
        title: string;
        issuer: string;
        documentNumber: string;
        holderName: string;
        issueDate: string;
        expiryDate?: string;
        additionalData?: Record<string, any>;
    };
    error?: string;
}

// Mock RTO (Driving License)
class RTOIssuer implements IssuerAPI {
    name = 'Ministry of Road Transport and Highways';
    endpoint = 'https://parivahan.gov.in/api/verify';

    async verifyDocument(dlNumber: string): Promise<IssuerResponse> {
        // Simulate API delay
        await this.delay(1500);

        // Mock validation
        if (dlNumber.length < 10) {
            return {
                success: false,
                verified: false,
                error: 'Invalid DL number format',
            };
        }

        return {
            success: true,
            verified: true,
            data: {
                type: 'DRIVING_LICENSE',
                title: 'Driving License',
                issuer: this.name,
                documentNumber: dlNumber,
                holderName: 'Aditya Dave',
                issueDate: '2021-03-10',
                expiryDate: '2041-03-10',
                additionalData: {
                    vehicleClasses: ['LMV', 'MCWG'],
                    bloodGroup: 'O+',
                    address: 'Mumbai, Maharashtra',
                },
            },
        };
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Mock UIDAI (Aadhaar)
class UIDAIIssuer implements IssuerAPI {
    name = 'Unique Identification Authority of India';
    endpoint = 'https://uidai.gov.in/api/verify';

    async verifyDocument(aadhaarNumber: string): Promise<IssuerResponse> {
        await this.delay(2000);

        if (aadhaarNumber.length !== 12) {
            return {
                success: false,
                verified: false,
                error: 'Aadhaar number must be 12 digits',
            };
        }

        return {
            success: true,
            verified: true,
            data: {
                type: 'AADHAAR',
                title: 'Aadhaar Card',
                issuer: this.name,
                documentNumber: aadhaarNumber,
                holderName: 'Aditya Dave',
                issueDate: '2020-01-15',
                additionalData: {
                    dob: '1995-06-15',
                    gender: 'Male',
                    address: 'Mumbai, Maharashtra 400001',
                },
            },
        };
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Mock Income Tax Department (PAN)
class IncomeTaxIssuer implements IssuerAPI {
    name = 'Income Tax Department';
    endpoint = 'https://incometaxindia.gov.in/api/verify';

    async verifyDocument(panNumber: string): Promise<IssuerResponse> {
        await this.delay(1000);

        if (panNumber.length !== 10) {
            return {
                success: false,
                verified: false,
                error: 'PAN must be 10 characters',
            };
        }

        return {
            success: true,
            verified: true,
            data: {
                type: 'PAN',
                title: 'PAN Card',
                issuer: this.name,
                documentNumber: panNumber,
                holderName: 'Aditya Dave',
                issueDate: '2019-06-20',
                additionalData: {
                    fatherName: 'Rajesh Dave',
                    dob: '1995-06-15',
                },
            },
        };
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Mock University (Degree)
class UniversityIssuer implements IssuerAPI {
    name = 'Mumbai University';
    endpoint = 'https://mu.ac.in/api/verify';

    async verifyDocument(enrollmentNumber: string): Promise<IssuerResponse> {
        await this.delay(1800);

        if (enrollmentNumber.length < 8) {
            return {
                success: false,
                verified: false,
                error: 'Invalid enrollment number',
            };
        }

        return {
            success: true,
            verified: true,
            data: {
                type: 'DEGREE',
                title: 'Bachelor of Technology',
                issuer: this.name,
                documentNumber: enrollmentNumber,
                holderName: 'Aditya Dave',
                issueDate: '2023-06-15',
                additionalData: {
                    degree: 'B.Tech in Computer Science',
                    grade: 'First Class with Distinction',
                    cgpa: '8.9',
                    yearOfPassing: '2023',
                },
            },
        };
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Mock Health Ministry (Vaccination)
class HealthMinistryIssuer implements IssuerAPI {
    name = 'Ministry of Health & Family Welfare';
    endpoint = 'https://cowin.gov.in/api/verify';

    async verifyDocument(certificateId: string): Promise<IssuerResponse> {
        await this.delay(1200);

        return {
            success: true,
            verified: true,
            data: {
                type: 'VACCINATION',
                title: 'COVID-19 Vaccination Certificate',
                issuer: this.name,
                documentNumber: certificateId,
                holderName: 'Aditya Dave',
                issueDate: '2021-08-15',
                additionalData: {
                    vaccine: 'Covishield',
                    doses: 2,
                    dose1Date: '2021-06-15',
                    dose2Date: '2021-08-15',
                },
            },
        };
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Issuer Registry
class IssuerRegistry {
    private issuers: Map<string, IssuerAPI> = new Map();

    constructor() {
        this.issuers.set('RTO', new RTOIssuer());
        this.issuers.set('UIDAI', new UIDAIIssuer());
        this.issuers.set('INCOME_TAX', new IncomeTaxIssuer());
        this.issuers.set('UNIVERSITY', new UniversityIssuer());
        this.issuers.set('HEALTH', new HealthMinistryIssuer());
    }

    getIssuer(type: string): IssuerAPI | undefined {
        return this.issuers.get(type);
    }

    getAllIssuers(): Array<{ key: string; name: string }> {
        return Array.from(this.issuers.entries()).map(([key, issuer]) => ({
            key,
            name: issuer.name,
        }));
    }

    async verifyDocument(issuerType: string, documentNumber: string): Promise<IssuerResponse> {
        const issuer = this.getIssuer(issuerType);
        if (!issuer) {
            return {
                success: false,
                verified: false,
                error: 'Issuer not found',
            };
        }

        return await issuer.verifyDocument(documentNumber);
    }
}

export const issuerRegistry = new IssuerRegistry();
