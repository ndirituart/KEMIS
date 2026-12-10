import csv
import random
import string

# Configuration
INPUT_FILE = 'data.csv'
OUTPUT_FILE = 'cleaned_data.csv'
KNEC_COUNTER = 21 # Starts where the SQL script left off
ULI_COUNTER = 21
INACTIVE_TRACKER = set() # Keeps track of which schools have an inactive student

# Helper Functions
def generate_random_string(length=7):
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=length))

def generate_phone():
    return f"+2547{random.randint(10000000, 99999999)}"

def is_muslim_name(first_name):
    muslim_names = ['hassan', 'yusuf', 'amani', 'jabari', 'ali', 'omar', 'fatuma', 'aisha', 'mohamed', 'said', 'abdalla']
    return first_name.lower() in muslim_names

# Read and Process
with open(INPUT_FILE, mode='r', encoding='utf-8-sig') as infile, \
     open(OUTPUT_FILE, mode='w', encoding='utf-8', newline='') as outfile:
    
    reader = csv.DictReader(infile)
    fieldnames = reader.fieldnames
    writer = csv.DictWriter(outfile, fieldnames=fieldnames)
    writer.writeheader()

    for row in reader:
        # 1. Status Logic (One inactive per school)
        school_id = row['institutionId']
        if school_id not in INACTIVE_TRACKER and row['status'] == 'active':
            # 10% chance to make this row inactive if the school doesn't have one yet
            if random.random() < 0.1: 
                row['status'] = 'inactive'
                INACTIVE_TRACKER.add(school_id)

        # 2. Religion
        row['religion'] = 'Islam' if is_muslim_name(row['firstName']) else 'Christian'

        # 3. KNEC Assessment
        row['knecAssessmentNumber'] = f"KNEC-{str(KNEC_COUNTER).zfill(7)}"
        KNEC_COUNTER += 1

        # 4. ULI Generation
        type_code = 'SPE' if row['isSne'].lower() == 'true' else 'REG'
        random_chars = ''.join(random.choices(string.ascii_uppercase + string.digits, k=3))
        row['uli'] = f"KEN-{type_code}-{random_chars}-{str(ULI_COUNTER).zfill(3)}"
        ULI_COUNTER += 1

        # 5. Location of Birth
        if not row['locationOfBirth']:
            row['locationOfBirth'] = f"{row['subCountyOfBirth']} District Hospital"

        # 6. Medical Condition & SNE
        if row['isSne'].lower() == 'true':
            if not row['medicalCondition']:
                row['medicalCondition'] = random.choice(['Visual Impairment', 'Hearing Impairment', 'Down Syndrome', 'Physical Disability'])
            
            row['assistiveDeviceRequired'] = 'Yes'
            if not row['assistiveDeviceName']:
                if 'Visual' in row['medicalCondition']:
                    row['assistiveDeviceName'] = 'Braille Machine'
                    row['assistiveDeviceType'] = 'Visual Aid'
                elif 'Hearing' in row['medicalCondition']:
                    row['assistiveDeviceName'] = 'Hearing Aid'
                    row['assistiveDeviceType'] = 'Auditory Device'
                else:
                    row['assistiveDeviceName'] = 'Wheelchair'
                    row['assistiveDeviceType'] = 'Mobility Aid'
        else:
            # Random medical conditions for non-SNE
            if random.random() < 0.15:
                row['medicalCondition'] = random.choice(['Asthmatic', 'Diabetic', 'Short-sighted', 'Sickle Cell'])
            else:
                row['medicalCondition'] = ''

        # 7. Citizenship & ID
        row['citizenshipStatus'] = 'Citizen'
        row['identificationDocumentType'] = 'Birth Certificate'
        row['birthCertificateNumber'] = f"BIRTH-{generate_random_string()}"

        # 8. Parent Details
        if not row['parentFirstName']:
            row['parentFirstName'] = random.choice(['John', 'Jane', 'Peter', 'Mary', 'David', 'Sarah'])
        if not row['parentLastName']:
            row['parentLastName'] = row['lastName']
        if not row['parentRelationship']:
            row['parentRelationship'] = random.choice(['Father', 'Mother', 'Guardian'])
        
        row['parentIdType'] = 'National ID'
        row['parentNationalId'] = str(random.randint(10000000, 99999999))
        row['parentCountry'] = 'Kenya'
        row['parentMobileNo'] = generate_phone()
        row['parentEmailId'] = f"{row['parentFirstName'].lower()}.{row['parentLastName'].lower()}@gmail.com"

        # 9. File URLs (Simulated)
        row['studentPhotoUrl'] = f"/uploads/learners/{row['uli']}_photo.png"
        row['studentBirthCertUrl'] = f"/uploads/learners/{row['uli']}_cert.pdf"
        row['parentIdUrl'] = f"/uploads/learners/{row['uli']}_parentid.pdf"

        # Write the row
        writer.writerow(row)

print("CSV Processing Complete! Saved as cleaned_data.csv")