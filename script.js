let supabaseUrl = 'https://xdoyebhkegroujpdxqzs.supabase.co'
let supabaseKey = 'sb_publishable_TlSnezCixeZg1SAO-wCBUw_ialkE5t9'

const _supabase = supabase.createClient(supabaseUrl, supabaseKey)

async function Yuborish() {
    let ism = document.getElementById('ism').value
    let familya = document.getElementById('familiya').value
    let yosh = document.getElementById('yosh').value


    const { data , error } = await _supabase
        .from('Nurmuhammad')
        .insert(
            [
                {
                    Ism: ism,
                    Familiya: familya,
                    Yosh: yosh,
                }
            ]
        )

        if (error) {
            alert("Xatolik yuz berdi!" + error.message);
        }
        else {
            alert("bazaga qoshildi")
            
        }
    
}




