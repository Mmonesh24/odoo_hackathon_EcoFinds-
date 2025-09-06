using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace backend.Models
{
    public class User
    {
            [Key]
            [Column(TypeName = "varchar(50)")]
            public string? Id { get; set; }

            [Required]
            [Column(TypeName = "varchar(50)")]
            public required string Name { get; set; }

            [Column(TypeName = "varchar(50)")]
            public required string Email { get; set; }

            [Column(TypeName = "varchar(50)")]
            public required string Password { get; set; }

            [Column(TypeName = "varchar(50)")]
            public required string Number { get; set; }

            [JsonIgnore]
            public List<UserHistory> UserHistory { get; set; } = new List<UserHistory>();

            [JsonIgnore]
            public List<UserProduct> userProduct { get; set; } = new List<UserProduct>();
        }

    }
