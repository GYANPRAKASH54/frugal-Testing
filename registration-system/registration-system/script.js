// Data for location dropdowns
        const locationData = {
            US: {
                states: ['California', 'Texas', 'New York', 'Florida', 'Illinois', 'Pennsylvania', 'Ohio', 'Georgia'],
                cities: {
                    California: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento'],
                    Texas: ['Houston', 'Dallas', 'Austin', 'San Antonio'],
                    'New York': ['New York City', 'Buffalo', 'Albany', 'Rochester'],
                    Florida: ['Miami', 'Tampa', 'Jacksonville', 'Orlando'],
                    Illinois: ['Chicago', 'Springfield', 'Aurora', 'Naperville'],
                    Pennsylvania: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie'],
                    Ohio: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo'],
                    Georgia: ['Atlanta', 'Augusta', 'Savannah', 'Athens']
                }
            },
            CA: {
                states: ['Ontario', 'Quebec', 'British Columbia', 'Alberta', 'Manitoba'],
                cities: {
                    Ontario: ['Toronto', 'Ottawa', 'Hamilton', 'London'],
                    Quebec: ['Montreal', 'Quebec City', 'Gatineau', 'Laval'],
                    'British Columbia': ['Vancouver', 'Victoria', 'Surrey', 'Burnaby'],
                    Alberta: ['Calgary', 'Edmonton', 'Lethbridge', 'Red Deer'],
                    Manitoba: ['Winnipeg', 'Brandon', 'Missoula', 'Thompson']
                }
            },
            UK: {
                states: ['England', 'Scotland', 'Wales', 'Northern Ireland'],
                cities: {
                    England: ['London', 'Manchester', 'Birmingham', 'Leeds'],
                    Scotland: ['Edinburgh', 'Glasgow', 'Aberdeen', 'Dundee'],
                    Wales: ['Cardiff', 'Swansea', 'Newport', 'Wrexham'],
                    'Northern Ireland': ['Belfast', 'Derry', 'Lisburn', 'Armagh']
                }
            },
            AU: {
                states: ['New South Wales', 'Victoria', 'Queensland', 'Western Australia', 'South Australia'],
                cities: {
                    'New South Wales': ['Sydney', 'Newcastle', 'Wollongong', 'Central Coast'],
                    Victoria: ['Melbourne', 'Geelong', 'Ballarat', 'Bendigo'],
                    Queensland: ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Cairns'],
                    'Western Australia': ['Perth', 'Fremantle', 'Mandurah', 'Bunbury'],
                    'South Australia': ['Adelaide', 'Port Adelaide', 'Glenelg', 'Campbelltown']
                }
            },
            IN: {
                states: ['Punjab', 'Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata'],
                cities: {
                    Punjab: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Mohali'],
                    Delhi: ['New Delhi', 'Old Delhi', 'South Delhi', 'East Delhi'],
                    Mumbai: ['Mumbai', 'Andheri', 'Bandra', 'Navi Mumbai'],
                    Bangalore: ['Bangalore', 'Whitefield', 'Koramangala', 'Indiranagar'],
                    Hyderabad: ['Hyderabad', 'Secunderabad', 'Gachibowli', 'Kondapur'],
                    Chennai: ['Chennai', 'Nungambakkam', 'T Nagar', 'Thiruvanmiyur'],
                    Kolkata: ['Kolkata', 'Ballygunge', 'Salt Lake', 'Newtown']
                }
            },
            DE: {
                states: ['Berlin', 'Bavaria', 'North Rhine-Westphalia', 'Hesse', 'Schleswig-Holstein'],
                cities: {
                    Berlin: ['Berlin', 'Charlottenburg', 'Kreuzberg', 'Prenzlauer Berg'],
                    Bavaria: ['Munich', 'Nuremberg', 'Augsburg', 'Regensburg'],
                    'North Rhine-Westphalia': ['Cologne', 'Düsseldorf', 'Dortmund', 'Essen'],
                    Hesse: ['Frankfurt', 'Wiesbaden', 'Darmstadt', 'Hanau'],
                    'Schleswig-Holstein': ['Kiel', 'Lübeck', 'Flensburg', 'Norderstedt']
                }
            },
            FR: {
                states: ['Île-de-France', 'Provence-Alpes', 'Auvergne-Rhône-Alpes', 'Nouvelle-Aquitaine'],
                cities: {
                    'Île-de-France': ['Paris', 'Boulogne-Billancourt', 'Neuilly-sur-Seine', 'Versailles'],
                    'Provence-Alpes': ['Marseille', 'Nice', 'Toulon', 'Cannes'],
                    'Auvergne-Rhône-Alpes': ['Lyon', 'Grenoble', 'Saint-Étienne', 'Villeurbanne'],
                    'Nouvelle-Aquitaine': ['Bordeaux', 'Limoges', 'Poitiers', 'La Rochelle']
                }
            },
            JP: {
                states: ['Tokyo', 'Osaka', 'Kyoto', 'Yokohama', 'Nagoya'],
                cities: {
                    Tokyo: ['Tokyo', 'Shinjuku', 'Shibuya', 'Chiyoda'],
                    Osaka: ['Osaka', 'Kobe', 'Kyoto', 'Sakai'],
                    Kyoto: ['Kyoto', 'Uji', 'Yawata', 'Nantan'],
                    Yokohama: ['Yokohama', 'Kawasaki', 'Chiba', 'Yamato'],
                    Nagoya: ['Nagoya', 'Toyota', 'Anjo', 'Kasugai']
                }
            },
            BR: {
                states: ['São Paulo', 'Rio de Janeiro', 'Bahia', 'Minas Gerais', 'Santa Catarina'],
                cities: {
                    'São Paulo': ['São Paulo', 'Campinas', 'Santo André', 'Guarulhos'],
                    'Rio de Janeiro': ['Rio de Janeiro', 'Niterói', 'Duque de Caxias', 'São Gonçalo'],
                    Bahia: ['Salvador', 'Feira de Santana', 'Vitória da Conquista', 'Ilhéus'],
                    'Minas Gerais': ['Belo Horizonte', 'Uberlândia', 'Contagem', 'Juiz de Fora'],
                    'Santa Catarina': ['Florianópolis', 'Blumenau', 'Joinville', 'Criciúma']
                }
            },
            MX: {
                states: ['Mexico City', 'State of Mexico', 'Jalisco', 'Puebla', 'Veracruz'],
                cities: {
                    'Mexico City': ['Mexico City', 'Benito Juárez', 'Coyoacán', 'Iztapalapa'],
                    'State of Mexico': ['Ecatepec', 'Naucalpán', 'Toluca', 'Tlalnepantla'],
                    Jalisco: ['Guadalajara', 'Zapopan', 'Tlaquepaque', 'Tonalá'],
                    Puebla: ['Puebla', 'Cholula', 'Atlixco', 'Tehuacán'],
                    Veracruz: ['Veracruz', 'Xalapa', 'Coatzacoalcos', 'Córdoba']
                }
            }
        };

        const disposableDomains = [
            'tempmail.com', 'guerrillamail.com', '10minutemail.com', 'mailinator.com',
            'temp-mail.org', 'throwaway.email', 'fakeinbox.com', 'temp-mail.io',
            'maildrop.cc', 'yopmail.com', 'mailnesia.com', 'sharklasers.com',
            'trashmail.com', 'spam4.me', 'tempemail.com'
        ];

        const countryPhoneCodes = {
            US: '+1',
            CA: '+1',
            UK: '+44',
            AU: '+61',
            IN: '+91',
            DE: '+49',
            FR: '+33',
            JP: '+81',
            BR: '+55',
            MX: '+52'
        };

        const form = document.getElementById('registrationForm');
        const submitBtn = document.getElementById('submitBtn');
        const successAlert = document.getElementById('successAlert');
        const errorAlert = document.getElementById('errorAlert');
        const errorList = document.getElementById('errorList');

        // Validation functions
        function validateRequired(value) {
            return value.trim() !== '';
        }

        function validateEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) return false;

            const domain = email.split('@')[1].toLowerCase();
            return !disposableDomains.includes(domain);
        }

        function validatePhone(phone, country) {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(phone)) return false;

            if (country) {
                const countryCode = countryPhoneCodes[country];
                const phoneDigits = phone.replace(/\D/g, '');
                return phoneDigits.length >= 10;
            }
            return true;
        }

        function validateAge(age) {
            if (age === '') return true;
            const numAge = parseInt(age);
            return numAge >= 13 && numAge <= 120;
        }

        function validatePassword(password) {
            return password.length >= 8;
        }

        function validatePasswordMatch(password, confirmPassword) {
            return password === confirmPassword;
        }

        function getPasswordStrength(password) {
            if (password.length < 8) return 'weak';
            
            let strength = 0;
            if (/[a-z]/.test(password)) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/\d/.test(password)) strength++;
            if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;

            if (strength <= 1) return 'weak';
            if (strength <= 2) return 'medium';
            return 'strong';
        }

        function validateGender() {
            return document.querySelector('input[name="gender"]:checked') !== null;
        }

        function validateTerms() {
            return document.getElementById('terms').checked;
        }

        // Update password strength meter
        document.getElementById('password').addEventListener('input', function() {
            const password = this.value;
            const strengthContainer = document.getElementById('passwordStrength');

            if (password.length === 0) {
                strengthContainer.innerHTML = '';
                return;
            }

            const strength = getPasswordStrength(password);
            strengthContainer.innerHTML = `
                <div class="strength-meter">
                    <div class="strength-bar ${strength}"></div>
                </div>
                <span class="strength-text ${strength}">Password strength: <strong>${strength.charAt(0).toUpperCase() + strength.slice(1)}</strong></span>
            `;
        });

        // Country change - populate states
        document.getElementById('country').addEventListener('change', function() {
            const country = this.value;
            const stateSelect = document.getElementById('state');
            const citySelect = document.getElementById('city');

            stateSelect.innerHTML = '<option value="">Select State</option>';
            citySelect.innerHTML = '<option value="">Select City</option>';
            stateSelect.disabled = !country;
            citySelect.disabled = true;

            if (country && locationData[country]) {
                const states = locationData[country].states;
                states.forEach(state => {
                    const option = document.createElement('option');
                    option.value = state;
                    option.textContent = state;
                    stateSelect.appendChild(option);
                });
            }

            validateField(stateSelect);
        });

        // State change - populate cities
        document.getElementById('state').addEventListener('change', function() {
            const country = document.getElementById('country').value;
            const state = this.value;
            const citySelect = document.getElementById('city');

            citySelect.innerHTML = '<option value="">Select City</option>';
            citySelect.disabled = !state;

            if (country && state && locationData[country] && locationData[country].cities[state]) {
                const cities = locationData[country].cities[state];
                cities.forEach(city => {
                    const option = document.createElement('option');
                    option.value = city;
                    option.textContent = city;
                    citySelect.appendChild(option);
                });
            }

            validateField(citySelect);
        });

        // Real-time validation
        function validateField(field) {
            const fieldName = field.name || field.id;
            let isValid = true;
            let errorMessage = '';

            switch (fieldName) {
                case 'firstName':
                case 'lastName':
                    isValid = validateRequired(field.value);
                    errorMessage = 'This field is required';
                    break;
                case 'email':
                    if (!validateRequired(field.value)) {
                        isValid = false;
                        errorMessage = 'Email is required';
                    } else if (!validateEmail(field.value)) {
                        isValid = false;
                        errorMessage = 'Invalid email or disposable domain detected';
                    }
                    break;
                case 'phone':
                    const country = document.getElementById('country').value;
                    if (!validateRequired(field.value)) {
                        isValid = false;
                        errorMessage = 'Phone number is required';
                    } else if (!validatePhone(field.value, country)) {
                        isValid = false;
                        errorMessage = country ? `Invalid phone format for ${country}` : 'Invalid phone format';
                    }
                    break;
                case 'age':
                    if (!validateAge(field.value)) {
                        isValid = false;
                        errorMessage = 'Age must be between 13 and 120';
                    }
                    break;
                case 'password':
                    if (!validateRequired(field.value)) {
                        isValid = false;
                        errorMessage = 'Password is required';
                    } else if (!validatePassword(field.value)) {
                        isValid = false;
                        errorMessage = 'Password must be at least 8 characters';
                    }
                    break;
                case 'confirmPassword':
                    const password = document.getElementById('password').value;
                    if (!validateRequired(field.value)) {
                        isValid = false;
                        errorMessage = 'Confirm password is required';
                    } else if (!validatePasswordMatch(password, field.value)) {
                        isValid = false;
                        errorMessage = 'Passwords do not match';
                    }
                    break;
                case 'gender':
                    isValid = validateGender();
                    errorMessage = 'Please select a gender';
                    break;
                case 'terms':
                    isValid = validateTerms();
                    errorMessage = 'You must agree to the terms and conditions';
                    break;
            }

            updateFieldUI(field, isValid, errorMessage);
            return isValid;
        }

        function updateFieldUI(field, isValid, errorMessage) {
            const fieldName = field.name || field.id;
            let errorElement;

            if (fieldName === 'gender' || fieldName === 'terms') {
                errorElement = document.querySelector(`input[name="${fieldName}"]`)?.parentElement?.parentElement?.querySelector('.error-text');
            } else {
                errorElement = field.parentElement.querySelector('.error-text');
            }

            if (fieldName !== 'gender' && fieldName !== 'terms') {
                if (isValid && field.value.trim() !== '') {
                    field.classList.remove('invalid');
                    field.classList.add('valid');
                } else if (!isValid && field.value.trim() !== '') {
                    field.classList.remove('valid');
                    field.classList.add('invalid');
                } else {
                    field.classList.remove('valid', 'invalid');
                }
            }

            if (errorElement) {
                if (!isValid && field.value.trim() !== '') {
                    errorElement.textContent = errorMessage;
                    errorElement.classList.add('show');
                } else {
                    errorElement.classList.remove('show');
                }
            }
        }

        // Add event listeners for real-time validation
        ['firstName', 'lastName', 'email', 'phone', 'age', 'password', 'confirmPassword'].forEach(fieldId => {
            document.getElementById(fieldId).addEventListener('blur', function() {
                validateField(this);
            });
            document.getElementById(fieldId).addEventListener('input', function() {
                validateField(this);
            });
        });

        document.querySelectorAll('input[name="gender"]').forEach(radio => {
            radio.addEventListener('change', function() {
                validateField(this);
            });
        });

        document.getElementById('terms').addEventListener('change', function() {
            validateField(this);
        });

        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Hide previous alerts
            successAlert.classList.remove('show');
            errorAlert.classList.remove('show');
            errorList.innerHTML = '';

            // Validate all fields
            const fieldsToValidate = ['firstName', 'lastName', 'email', 'phone', 'password', 'confirmPassword'];
            const errors = [];

            fieldsToValidate.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (!validateField(field)) {
                    const label = document.querySelector(`label[for="${fieldId}"]`);
                    const labelText = label ? label.textContent.replace('*', '').trim() : fieldId;
                    errors.push(labelText);
                }
            });

            if (!validateGender()) {
                errors.push('Gender');
            }

            if (!validateTerms()) {
                errors.push('Terms & Conditions');
            }

            if (errors.length > 0) {
                errors.forEach(error => {
                    const li = document.createElement('li');
                    li.textContent = error;
                    errorList.appendChild(li);
                });
                errorAlert.classList.add('show');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            // Show success message
            successAlert.classList.add('show');
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Log form data (in a real app, this would be sent to a server)
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            console.log('Form submitted with data:', data);

            // Reset form after 2 seconds
            setTimeout(() => {
                form.reset();
                document.getElementById('passwordStrength').innerHTML = '';
                document.querySelectorAll('input, select').forEach(field => {
                    field.classList.remove('valid', 'invalid');
                });
                successAlert.classList.remove('show');
            }, 3000);
        });

        // Update submit button state
        function updateSubmitButton() {
            const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'password', 'confirmPassword'];
            const allFilled = requiredFields.every(fieldId => {
                const field = document.getElementById(fieldId);
                return field.value.trim() !== '';
            });

            const genderSelected = document.querySelector('input[name="gender"]:checked') !== null;
            const termsChecked = document.getElementById('terms').checked;

            submitBtn.disabled = !(allFilled && genderSelected && termsChecked);
        }

        ['firstName', 'lastName', 'email', 'phone', 'password', 'confirmPassword'].forEach(fieldId => {
            document.getElementById(fieldId).addEventListener('input', updateSubmitButton);
        });

        document.querySelectorAll('input[name="gender"]').forEach(radio => {
            radio.addEventListener('change', updateSubmitButton);
        });

        document.getElementById('terms').addEventListener('change', updateSubmitButton);

        // Initialize submit button state
        updateSubmitButton();
