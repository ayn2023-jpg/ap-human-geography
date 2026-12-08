using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Windows.Forms;

[assembly: AssemblyTitle("Atlas AP Human Geography")]
[assembly: AssemblyDescription("Offline Atlas study hub")]
[assembly: AssemblyCompany("Narayan Yadav")]
[assembly: AssemblyVersion("1.0.0.0")]

internal static class AtlasLauncher
{
    [STAThread]
    private static void Main()
    {
        try
        {
            var folder = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "AtlasStudy");
            Directory.CreateDirectory(folder);

            var page = Path.Combine(folder, "atlas-complete.html");
            using (var embedded = Assembly.GetExecutingAssembly().GetManifestResourceStream("Atlas.Offline"))
            using (var output = File.Create(page))
                embedded.CopyTo(output);

            Process.Start(new ProcessStartInfo(new Uri(page).AbsoluteUri) { UseShellExecute = true });
        }
        catch (Exception error)
        {
            MessageBox.Show("Atlas could not open. " + error.Message, "Atlas",
                MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }
}
